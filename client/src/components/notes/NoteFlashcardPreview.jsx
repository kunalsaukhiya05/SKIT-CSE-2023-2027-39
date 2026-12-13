import React, { useState } from 'react';

/**
 * NoteFlashcardPreview
 * Lightweight offline Q&A flashcard deck derived from uploaded lecture notes.
 * Lets rural students quickly revise core definitions without downloading full PDFs.
 */
const NoteFlashcardPreview = ({
    cards = [
        {
            id: 'fc-1',
            subject: 'Distributed Systems',
            front: 'Why does Raft use randomized election timeouts (150ms–300ms)?',
            back: 'To prevent multiple followers from timing out simultaneously and causing repeated split votes.'
        },
        {
            id: 'fc-2',
            subject: 'Database Systems',
            front: 'What does the ESR rule stand for in MongoDB compound indexing?',
            back: 'Equality fields first, Sort fields second, Range filter fields last for optimal index scans.'
        },
        {
            id: 'fc-3',
            subject: 'Computer Networks',
            front: 'How does Forward Error Correction (FEC) help on lossy 2G/3G links?',
            back: 'It embeds redundant parity packets so lost audio frames are reconstructed without retransmission delay.'
        }
    ]
}) => {
    const [currentIdx, setCurrentIdx] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [masteredIds, setMasteredIds] = useState([]);

    const card = cards[currentIdx];
    const isMastered = masteredIds.includes(card.id);

    const handleNext = () => {
        setIsFlipped(false);
        setCurrentIdx((prev) => (prev + 1) % cards.length);
    };

    const handlePrev = () => {
        setIsFlipped(false);
        setCurrentIdx((prev) => (prev - 1 + cards.length) % cards.length);
    };

    const toggleMastered = () => {
        setMasteredIds((prev) =>
            prev.includes(card.id) ? prev.filter((id) => id !== card.id) : [...prev, card.id]
        );
    };

    return (
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-slate-100 space-y-3 shadow-lg">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-sm font-semibold text-white">Offline Quick Flashcards</h3>
                    <p className="text-[11px] text-slate-400">
                        Card {currentIdx + 1} of {cards.length} • {masteredIds.length} mastered
                    </p>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800 font-medium">
                    {card.subject}
                </span>
            </div>

            {/* Flip Surface */}
            <div
                onClick={() => setIsFlipped(!isFlipped)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setIsFlipped(!isFlipped);
                }}
                className={`min-h-[120px] p-4 rounded-xl border cursor-pointer transition flex flex-col justify-center items-center text-center select-none ${
                    isFlipped
                        ? 'bg-emerald-950/30 border-emerald-700/70 text-emerald-100'
                        : 'bg-slate-950/70 border-slate-800 hover:border-indigo-500/60 text-white'
                }`}
            >
                <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400 mb-1.5">
                    {isFlipped ? 'Answer (Tap to flip)' : 'Question (Tap to reveal)'}
                </span>
                <p className="text-xs sm:text-sm font-medium leading-relaxed">
                    {isFlipped ? card.back : card.front}
                </p>
            </div>

            {/* Navigation & Mastery Controls */}
            <div className="flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-1.5">
                    <button
                        type="button"
                        onClick={handlePrev}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
                    >
                        ← Prev
                    </button>
                    <button
                        type="button"
                        onClick={handleNext}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
                    >
                        Next →
                    </button>
                </div>

                <button
                    type="button"
                    onClick={toggleMastered}
                    className={`px-3 py-1.5 rounded-lg font-medium border transition ${
                        isMastered
                            ? 'bg-emerald-950/80 border-emerald-700 text-emerald-300'
                            : 'bg-slate-950 border-slate-700 text-slate-300 hover:text-white'
                    }`}
                >
                    {isMastered ? '✓ Mastered' : 'Mark Mastered'}
                </button>
            </div>
        </div>
    );
};

export default NoteFlashcardPreview;
