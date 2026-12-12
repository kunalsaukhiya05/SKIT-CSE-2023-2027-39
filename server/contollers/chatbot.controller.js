const chatModel = require("../models/chat.model");
const { callGeminiFlash, SUBJECT_CURRICULUM_CONTEXT } = require("../utils/geminiClient");

// Helper: Detect script or language hints [Manish Regar]
const detectLanguageAndComplexity = (query, requestedLang) => {
  const isDevanagari = /[\u0900-\u097F]/.test(query);
  const isHinglish = /\b(kya|kaise|kyun|batao|samjhao|padhna|karein|hain|hota|hoti)\b/i.test(query);

  let detectedLang = requestedLang || "en";
  if (isDevanagari) {
    detectedLang = "hi";
  } else if (isHinglish && requestedLang !== "en") {
    detectedLang = "bilingual";
  }

  // Determine estimated complexity based on query length & technical keywords
  const advancedKeywords = ["derivation", "proof", "matrix", "eigen", "algorithm", "architecture", "asymptotic", "optimization", "pipeline"];
  const isAdvanced = advancedKeywords.some((kw) => query.toLowerCase().includes(kw));
  const complexityLevel = isAdvanced ? "advanced" : query.split(" ").length > 12 ? "intermediate" : "introductory";

  return { detectedLang, complexityLevel };
};

// Ask Academic Doubt / Query Endpoint [Manish Regar]
const askQuestion = async (req, res) => {
  try {
    const studentId = req.studentId;
    const { query, subject = "General", topic = "", language = "en", classId } = req.body;

    if (!query || !query.trim()) {
      return res.status(400).json({ success: false, message: "Query message is required" });
    }

    const { detectedLang, complexityLevel } = detectLanguageAndComplexity(query.trim(), language);

    // Retrieve previous 6 interactions for multi-turn dialogue context
    const recentChats = await chatModel
      .find({ studentId })
      .sort({ createdAt: -1 })
      .limit(6);

    const history = recentChats.reverse().map((c) => ({
      role: "user",
      content: c.query,
    })).concat(
      recentChats.map((c) => ({
        role: "model",
        content: c.response,
      }))
    );

    const result = await callGeminiFlash({
      query: query.trim(),
      history,
      subject,
      topic,
      language: detectedLang,
    });

    const studentName = req.studentName || req.user?.fullName || "Student";

    const chatRecord = await chatModel.create({
      studentId,
      studentName,
      subject,
      topic,
      classId: classId || null,
      query: query.trim(),
      response: result.reply,
      language: detectedLang,
      complexityLevel,
      model: result.model,
      source: result.source,
      tokensUsed: result.tokensUsed || 0,
      latencyMs: result.latencyMs || 0,
    });

    return res.status(200).json({
      success: true,
      message: "Academic response generated successfully",
      chatId: chatRecord._id,
      reply: result.reply,
      source: result.source,
      model: result.model,
      language: detectedLang,
      complexityLevel,
      tokensUsed: result.tokensUsed,
      latencyMs: result.latencyMs,
      createdAt: chatRecord.createdAt,
    });
  } catch (err) {
    console.error("Error in askQuestion:", err);
    return res.status(500).json({ success: false, message: "Internal Server Error", error: err.message });
  }
};

// Retrieve Student Chat History [Manish Regar]
const getChatHistory = async (req, res) => {
  try {
    const studentId = req.studentId;
    const { page = 1, limit = 20, subject } = req.query;

    const query = { studentId };
    if (subject && subject !== "All") {
      query.subject = new RegExp(`^${subject}$`, "i");
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [history, total] = await Promise.all([
      chatModel.find(query).sort({ createdAt: -1 }).skip(skip).limit(parseInt(limit)),
      chatModel.countDocuments(query),
    ]);

    return res.status(200).json({
      success: true,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / parseInt(limit)),
      history,
    });
  } catch (err) {
    console.error("Error fetching chat history:", err);
    return res.status(500).json({ success: false, message: "Internal Server Error", error: err.message });
  }
};

// Clear Student Chat History [Manish Regar]
const clearChatHistory = async (req, res) => {
  try {
    const studentId = req.studentId;
    await chatModel.deleteMany({ studentId });

    return res.status(200).json({
      success: true,
      message: "Chat session history cleared successfully",
    });
  } catch (err) {
    console.error("Error clearing chat history:", err);
    return res.status(500).json({ success: false, message: "Internal Server Error", error: err.message });
  }
};


// Curriculum-Relevant Starter Prompts for Rural Students [Manish Regar]
const getSuggestedPrompts = async (req, res) => {
  try {
    const { subject } = req.query;

    const SUGGESTIONS = {
      "Computer Science": [
        "Explain QuickSort vs MergeSort with an easy analogy",
        "What are ACID properties in database transactions?",
        "Difference between process and thread in operating systems?",
        "How does binary search achieve O(log N) complexity?",
      ],
      "Mathematics": [
        "How to find eigenvalues and eigenvectors of a 2x2 matrix?",
        "What is the physical interpretation of double integration?",
        "Explain Taylor series expansion with a practical example",
        "Step-by-step method to solve first-order differential equations",
      ],
      "Physics": [
        "How does a PN junction diode work in forward bias?",
        "State and explain Gauss's law in electrostatics",
        "Difference between spontaneous and stimulated emission in lasers",
        "Explain the working principle of optical fiber communication",
      ],
      "General": [
        "How should I structure my revision 1 week before university exams?",
        "Explain the Pomodoro study technique for college students",
        "Tips to prepare laboratory viva and project defense presentations",
        "How to write a structured technical lab report?",
      ],
    };

    const prompts = (subject && SUGGESTIONS[subject])
      ? SUGGESTIONS[subject]
      : Object.values(SUGGESTIONS).flat().slice(0, 8);

    return res.status(200).json({
      success: true,
      subject: subject || "All",
      prompts,
    });
  } catch (err) {
    console.error("Error fetching suggested prompts:", err);
    return res.status(500).json({ success: false, message: "Internal Server Error", error: err.message });
  }
};

// Student Answer Quality Feedback [Manish Regar]
const submitFeedback = async (req, res) => {
  try {
    const { chatId } = req.params;
    const { feedback, comment } = req.body;

    if (!["helpful", "unhelpful"].includes(feedback)) {
      return res.status(400).json({ success: false, message: "Feedback must be 'helpful' or 'unhelpful'" });
    }

    const chat = await chatModel.findByIdAndUpdate(
      chatId,
      {
        feedback,
        feedbackComment: comment || "",
      },
      { new: true }
    );

    if (!chat) {
      return res.status(404).json({ success: false, message: "Chat interaction not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Feedback submitted successfully",
      feedback: chat.feedback,
    });
  } catch (err) {
    console.error("Error submitting feedback:", err);
    return res.status(500).json({ success: false, message: "Internal Server Error", error: err.message });
  }
};

// Curriculum subjects and topic index for student selection [Manish Regar]
const getCurriculumSubjects = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      subjects: Object.keys(SUBJECT_CURRICULUM_CONTEXT).map((name) => ({
        name,
        coreAreas: SUBJECT_CURRICULUM_CONTEXT[name].coreAreas,
        keywords: SUBJECT_CURRICULUM_CONTEXT[name].keywords.slice(0, 5),
      })),
    });
  } catch (err) {
    console.error("Error fetching curriculum subjects:", err);
    return res.status(500).json({ success: false, message: "Internal Server Error", error: err.message });
  }
};

// AI Tutor Usage & Bilingual Telemetry Aggregation [Manish Regar]
const getChatbotUsageStats = async (req, res) => {
  try {
    const [summaryAgg, languageBreakdown] = await Promise.all([
      chatModel.aggregate([
        {
          $group: {
            _id: null,
            totalQueries: { $sum: 1 },
            avgLatencyMs: { $avg: "$latencyMs" },
            totalTokensUsed: { $sum: "$tokensUsed" },
            helpfulCount: {
              $sum: { $cond: [{ $eq: ["$feedback", "helpful"] }, 1, 0] },
            },
            offlineFallbackCount: {
              $sum: { $cond: [{ $ne: ["$source", "gemini"] }, 1, 0] },
            },
          },
        },
        {
          $project: {
            _id: 0,
            totalQueries: 1,
            avgLatencyMs: { $round: [{ $ifNull: ["$avgLatencyMs", 0] }, 1] },
            totalTokensUsed: 1,
            helpfulCount: 1,
            offlineFallbackCount: 1,
          },
        },
      ]),
      chatModel.aggregate([
        {
          $group: {
            _id: "$language",
            count: { $sum: 1 },
          },
        },
        { $project: { _id: 0, language: "$_id", count: 1 } },
      ]),
    ]);

    return res.status(200).json({
      success: true,
      summary: summaryAgg[0] || {
        totalQueries: 0,
        avgLatencyMs: 0,
        totalTokensUsed: 0,
        helpfulCount: 0,
        offlineFallbackCount: 0,
      },
      languageBreakdown,
    });
  } catch (err) {
    console.error("Error aggregating chatbot usage stats:", err);
    return res.status(500).json({ success: false, message: "Internal Server Error", error: err.message });
  }
};

module.exports = {
  getSuggestedPrompts,
  getCurriculumSubjects,
  getChatbotUsageStats,
  submitFeedback,
  askQuestion,
  getChatHistory,
  clearChatHistory,
};
