import React, { useRef, useState, useEffect } from 'react';

/**
 * LiveClassWhiteboardOverlay
 * Picture-in-picture floating whiteboard overlay directly on top of the live video stream.
 * Allows faculty and selected students to sketch quick architectural diagrams, formulas,
 * or problem breakdowns with snapshot export for offline rural study.
 */
const LiveClassWhiteboardOverlay = ({
    isOpen = true,
    onClose,
    isInstructor = true
}) => {
    const canvasRef = useRef(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [color, setColor] = useState('#6366F1'); // Indigo
    const [lineWidth, setLineWidth] = useState(3);
    const [isEraser, setIsEraser] = useState(false);
    const [history, setHistory] = useState([]);
    const [isMinimized, setIsMinimized] = useState(false);

    const PALETTE = ['#FFFFFF', '#EF4444', '#F59E0B', '#10B981', '#3B82F6', '#6366F1'];

    // Setup canvas resolution and background
    useEffect(() => {
        if (!isOpen || isMinimized) return;
        const canvas = canvasRef.current;
        if (!canvas) return;

        canvas.width = canvas.parentElement.clientWidth || 640;
        canvas.height = 360;

        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#090D16';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        saveState();
    }, [isOpen, isMinimized]);

    const saveState = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        setHistory((prev) => [...prev.slice(-15), canvas.toDataURL()]);
    };

    const startDrawing = (e) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const ctx = canvas.getContext('2d');

        ctx.beginPath();
        ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
        ctx.strokeStyle = isEraser ? '#090D16' : color;
        ctx.lineWidth = isEraser ? 20 : lineWidth;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        setIsDrawing(true);
    };

    const draw = (e) => {
        if (!isDrawing) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const ctx = canvas.getContext('2d');

        ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
        ctx.stroke();
    };

    const stopDrawing = () => {
        if (isDrawing) {
            setIsDrawing(false);
            saveState();
        }
    };

    const handleClearCanvas = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#090D16';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        saveState();
    };

    const handleUndo = () => {
        if (history.length <= 1) return;
        const previousDataUrl = history[history.length - 2];
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const img = new Image();
        img.src = previousDataUrl;
        img.onload = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0);
            setHistory((prev) => prev.slice(0, -1));
        };
    };

    const handleExportSnapshot = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const link = document.createElement('a');
        link.download = `whiteboard-note-${Date.now()}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    };

    if (!isOpen) return null;

    if (isMinimized) {
        return (
            <div className="fixed bottom-20 right-6 z-40">
                <button
                    onClick={() => setIsMinimized(false)}
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-3 py-2 rounded-full shadow-2xl transition"
                >
                    <span>✏️ Whiteboard (Minimized)</span>
                </button>
            </div>
        );
    }

    return (
        <div className="fixed bottom-16 right-6 z-40 w-[640px] max-w-[95vw] bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl text-slate-100 overflow-hidden animate-fade-in flex flex-col">
            {/* Whiteboard Header */}
            <div className="flex items-center justify-between p-3 bg-slate-950 border-b border-slate-800">
                <div className="flex items-center gap-2">
                    <span className="text-base">📐</span>
                    <h3 className="font-semibold text-xs text-white">Live Whiteboard Canvas</h3>
                    <span className="text-[10px] bg-indigo-950 text-indigo-300 border border-indigo-800 px-1.5 py-0.5 rounded">
                        {isInstructor ? 'Presenter Host' : 'Viewer Mode'}
                    </span>
                </div>
                <div className="flex items-center gap-1.5">
                    <button
                        onClick={() => setIsMinimized(true)}
                        className="text-slate-400 hover:text-white px-2 py-0.5 text-xs rounded hover:bg-slate-800"
                        title="Minimize"
                    >
                        —
                    </button>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-white px-2 py-0.5 text-xs rounded hover:bg-slate-800"
                        title="Close Canvas"
                    >
                        ✕
                    </button>
                </div>
            </div>

            {/* Drawing Tools Toolbar */}
            <div className="p-2 bg-slate-950/70 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs">
                {/* Color Swatches */}
                <div className="flex items-center gap-1.5">
                    {PALETTE.map((swatch) => (
                        <button
                            key={swatch}
                            onClick={() => {
                                setColor(swatch);
                                setIsEraser(false);
                            }}
                            style={{ backgroundColor: swatch }}
                            className={`w-5 h-5 rounded-full border transition ${
                                !isEraser && color === swatch ? 'ring-2 ring-indigo-400 scale-110' : 'border-slate-700 opacity-80'
                            }`}
                        />
                    ))}
                    <button
                        onClick={() => setIsEraser(!isEraser)}
                        className={`px-2 py-1 rounded text-[11px] border transition ${
                            isEraser ? 'bg-indigo-600 text-white border-indigo-500' : 'bg-slate-800 text-slate-300 border-slate-700'
                        }`}
                    >
                        🧹 Eraser
                    </button>
                </div>

                {/* Stroke Size and Actions */}
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                        <span>Pen:</span>
                        <input
                            type="range"
                            min="1"
                            max="12"
                            value={lineWidth}
                            onChange={(e) => setLineWidth(Number(e.target.value))}
                            className="w-16 accent-indigo-500 h-1 bg-slate-800 rounded cursor-pointer"
                        />
                    </div>
                    <button
                        onClick={handleUndo}
                        disabled={history.length <= 1}
                        className="text-[11px] bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 px-2 py-1 rounded border border-slate-700"
                    >
                        ↩ Undo
                    </button>
                    <button
                        onClick={handleClearCanvas}
                        className="text-[11px] bg-rose-950/50 hover:bg-rose-900 text-rose-300 px-2 py-1 rounded border border-rose-800/60"
                    >
                        Clear
                    </button>
                    <button
                        onClick={handleExportSnapshot}
                        className="text-[11px] bg-emerald-700 hover:bg-emerald-600 text-white font-medium px-2 py-1 rounded transition"
                        title="Download board snapshot for offline revision"
                    >
                        💾 Save Note
                    </button>
                </div>
            </div>

            {/* Canvas Surface */}
            <div className="relative bg-slate-950 flex justify-center">
                <canvas
                    ref={canvasRef}
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    className="cursor-crosshair w-full touch-none"
                    style={{ height: '340px' }}
                />
            </div>
        </div>
    );
};

export default LiveClassWhiteboardOverlay;
