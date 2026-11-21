import React, { useState } from 'react';

/**
 * CoHostAssignmentModal
 * Teacher delegation dialog to assign co-host and class monitor privileges to students.
 * Provides fine-grained role-based permission toggles to help moderate large classes.
 */
const CoHostAssignmentModal = ({
    isOpen,
    onClose,
    studentsList = [
        { id: 'u1', name: 'Manish Kumar', rollNo: 'B230960', email: 'b230960@skit.ac.in', isCoHost: false },
        { id: 'u2', name: 'Kunal Saukhiya', rollNo: 'B230912', email: 'b230912@skit.ac.in', isCoHost: true },
        { id: 'u3', name: 'Manish Regar', rollNo: 'B230944', email: 'b230944@skit.ac.in', isCoHost: false },
        { id: 'u4', name: 'Rishabh Jain', rollNo: 'B230965', email: 'b230965@skit.ac.in', isCoHost: false }
    ],
    onUpdateCoHostPermissions
}) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [coHosts, setCoHosts] = useState(studentsList.filter((s) => s.isCoHost));
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [permissions, setPermissions] = useState({
        canModerateChat: true,
        canAdmitFromLobby: true,
        canMuteParticipants: true,
        canLaunchQuizzes: false,
        canManageRecording: false
    });

    if (!isOpen) return null;

    const filteredStudents = studentsList.filter(
        (s) =>
            s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.rollNo.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleAssign = () => {
        if (!selectedStudent) return;
        const updated = [...coHosts.filter((c) => c.id !== selectedStudent.id), selectedStudent];
        setCoHosts(updated);
        onUpdateCoHostPermissions?.(selectedStudent.id, { isCoHost: true, permissions });
        setSelectedStudent(null);
    };

    const handleRevoke = (studentId) => {
        const updated = coHosts.filter((c) => c.id !== studentId);
        setCoHosts(updated);
        onUpdateCoHostPermissions?.(studentId, { isCoHost: false });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl text-slate-100 overflow-hidden flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between p-4 bg-slate-950/80 border-b border-slate-800">
                    <div className="flex items-center gap-2.5">
                        <span className="text-xl">🛡️</span>
                        <div>
                            <h2 className="font-semibold text-sm text-white">Classroom Co-Host & Moderator Delegation</h2>
                            <p className="text-[11px] text-slate-400">Assign teaching assistants and class monitors</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 text-sm transition"
                    >
                        ✕
                    </button>
                </div>

                <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
                    {/* Active Co-Hosts Chips */}
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-300">Active Co-Hosts ({coHosts.length}):</label>
                        {coHosts.length === 0 ? (
                            <p className="text-xs text-slate-500 italic">No co-hosts designated for this session yet.</p>
                        ) : (
                            <div className="flex flex-wrap gap-2">
                                {coHosts.map((coHost) => (
                                    <div
                                        key={coHost.id}
                                        className="flex items-center gap-2 bg-indigo-950/70 border border-indigo-800 text-indigo-200 text-xs px-2.5 py-1 rounded-lg"
                                    >
                                        <span>⭐ {coHost.name} ({coHost.rollNo})</span>
                                        <button
                                            onClick={() => handleRevoke(coHost.id)}
                                            className="text-indigo-400 hover:text-rose-400 text-xs font-bold"
                                            title="Revoke Co-Host privileges"
                                        >
                                            ✕
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Student Search Picker */}
                    <div className="space-y-2 pt-2 border-t border-slate-800/80">
                        <label className="text-xs font-semibold text-slate-300">Search Student to Promote:</label>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Type student name or roll number..."
                            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                        />

                        {searchQuery && (
                            <div className="bg-slate-950 border border-slate-800 rounded-lg max-h-36 overflow-y-auto divide-y divide-slate-800/60">
                                {filteredStudents.length === 0 ? (
                                    <p className="p-3 text-center text-xs text-slate-500">No students found.</p>
                                ) : (
                                    filteredStudents.map((st) => (
                                        <div
                                            key={st.id}
                                            onClick={() => {
                                                setSelectedStudent(st);
                                                setSearchQuery('');
                                            }}
                                            className="p-2.5 hover:bg-slate-800/60 cursor-pointer flex items-center justify-between text-xs"
                                        >
                                            <div>
                                                <span className="font-semibold text-slate-200">{st.name}</span>
                                                <span className="text-[11px] text-slate-400 ml-2 font-mono">{st.rollNo}</span>
                                            </div>
                                            <span className="text-[11px] text-indigo-400 font-medium">Select →</span>
                                        </div>
                                    ))
                                )}
                            </div>
                        )}
                    </div>

                    {/* Selected Student & Permission Matrix */}
                    {selectedStudent && (
                        <div className="p-3.5 bg-slate-950/80 rounded-xl border border-indigo-900/60 space-y-3 animate-fade-in">
                            <div className="flex items-center justify-between">
                                <div>
                                    <span className="text-xs font-bold text-white">Promoting: {selectedStudent.name}</span>
                                    <span className="text-[11px] text-slate-400 font-mono ml-2">({selectedStudent.rollNo})</span>
                                </div>
                                <button
                                    onClick={() => setSelectedStudent(null)}
                                    className="text-slate-400 hover:text-white text-xs"
                                >
                                    Cancel
                                </button>
                            </div>

                            <div className="space-y-1.5 text-xs">
                                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">Granted Permissions:</label>
                                {[
                                    { key: 'canModerateChat', label: 'Moderate Live Doubt Chat & Remove Spam' },
                                    { key: 'canAdmitFromLobby', label: 'Admit Students from Pre-Session Lobby' },
                                    { key: 'canMuteParticipants', label: 'Mute Participant Microphones & Audio' },
                                    { key: 'canLaunchQuizzes', label: 'Broadcast Interactive Pop Quizzes' },
                                    { key: 'canManageRecording', label: 'Control Live Cloud Recording' }
                                ].map((perm) => (
                                    <label key={perm.key} className="flex items-center gap-2 cursor-pointer text-slate-300 hover:text-white">
                                        <input
                                            type="checkbox"
                                            checked={permissions[perm.key]}
                                            onChange={(e) =>
                                                setPermissions((prev) => ({ ...prev, [perm.key]: e.target.checked }))
                                            }
                                            className="rounded border-slate-700 text-indigo-600 focus:ring-0 bg-slate-900"
                                        />
                                        <span>{perm.label}</span>
                                    </label>
                                ))}
                            </div>

                            <button
                                onClick={handleAssign}
                                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2 rounded-lg text-xs transition shadow"
                            >
                                Confirm Co-Host Appointment
                            </button>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-3 bg-slate-950/80 border-t border-slate-800 flex justify-end">
                    <button
                        onClick={onClose}
                        className="bg-slate-800 hover:bg-slate-700 text-white text-xs px-4 py-1.5 rounded-lg font-medium transition"
                    >
                        Done
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CoHostAssignmentModal;
