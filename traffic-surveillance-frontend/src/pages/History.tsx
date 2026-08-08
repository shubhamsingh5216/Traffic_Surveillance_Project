import { useState } from "react";
import { Trash2 } from "lucide-react";
import { clearHistory, readHistory } from "../services/history";

const History = () => {
    const [records, setRecords] = useState(readHistory);
    function removeAll() { clearHistory(); setRecords([]); }

    return (
        <section className="page-shell">
            <div className="mx-auto w-full max-w-6xl">
                <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">Audit trail</p>
                        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">Detection history</h1>
                        <p className="mt-2 text-slate-500">Recent results saved in this browser for quick review.</p>
                    </div>
                    {records.length > 0 && (
                        <button type="button" onClick={removeAll} className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-red-200 hover:text-red-700">
                            <Trash2 size={16} /> Clear history
                        </button>
                    )}
                </div>

                <div className="section-card overflow-hidden">
                    {records.length === 0 ? (
                        <div className="p-14 text-center text-sm text-slate-400">No detections have been recorded yet. Start with an image scan or video analysis.</div>
                    ) : (
                        <div className="history-grid">
                            {records.map((record) => (
                                <div key={record.id} className="history-item sm:grid-cols-[1fr_auto_auto] sm:items-center">
                                    <div>
                                        <p className="font-semibold text-slate-900">{record.plate ?? `${record.detections ?? 0} plates from video`}</p>
                                        <p className="mt-1 text-xs text-slate-500">{record.source === "image" ? `${record.vehicle?.owner ?? "Vehicle lookup unavailable"} · ${record.vehicle?.model ?? "Unknown model"}` : `${record.frames ?? 0} total frames processed`}</p>
                                    </div>
                                    <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-600">{record.source}</span>
                                    <time className="text-xs text-slate-400" dateTime={record.createdAt}>{new Date(record.createdAt).toLocaleString()}</time>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default History;
