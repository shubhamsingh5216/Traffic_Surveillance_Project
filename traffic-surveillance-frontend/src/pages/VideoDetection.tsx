import { useState } from "react";
import { AlertCircle, Film, LoaderCircle, Play } from "lucide-react";
import { detectVideo, getApiError } from "../services/api";
import { saveDetection } from "../services/history";
import type { VideoResponse } from "../types/vehicle";

const VideoDetection = () => {
    const [file, setFile] = useState<File | null>(null);
    const [result, setResult] = useState<VideoResponse | null>(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function submit() {
        if (!file) return;
        setLoading(true);
        setError("");
        setResult(null);
        try {
            const detection = await detectVideo(file);
            setResult(detection);
            const successful = detection.detections.filter((item) => item.result && "detected_plate" in item.result);
            saveDetection({ id: crypto.randomUUID(), createdAt: new Date().toISOString(), source: "video", frames: detection.total_frames, detections: successful.length });
        } catch (requestError) {
            setError(getApiError(requestError, "The video could not be processed."));
        } finally {
            setLoading(false);
        }
    }

    const plateCount = result?.detections.filter((item) => item.result && "detected_plate" in item.result).length ?? 0;

    return (
        <section className="page-shell">
            <div className="mx-auto w-full max-w-6xl">
                <div className="mb-8">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">Batch analysis</p>
                    <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">Video detection</h1>
                    <p className="mt-2 text-slate-500">Process a video through the frame sampling pipeline and review every detected plate.</p>
                </div>

                <div className="section-card">
                    <label htmlFor="video-upload" className="upload-dropzone flex min-h-[240px] cursor-pointer flex-col items-center justify-center rounded-[1.75rem] border border-dashed border-slate-300 bg-slate-50 px-6 text-center transition hover:border-blue-400 hover:bg-blue-50/50">
                        <Film size={34} className="text-blue-700" />
                        <span className="mt-4 text-lg font-semibold text-slate-900">{file ? file.name : "Select a video file"}</span>
                        <span className="mt-2 text-sm text-slate-500">MP4, MOV, AVI, or another format supported by OpenCV</span>
                        <input id="video-upload" type="file" accept="video/*" className="sr-only" onChange={(event) => setFile(event.target.files?.[0] ?? null)} />
                    </label>

                    <button
                        type="button"
                        disabled={!file || loading}
                        onClick={submit}
                        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300"
                    >
                        {loading ? <LoaderCircle size={18} className="animate-spin" /> : <Play size={18} />}
                        {loading ? "Processing frames..." : "Start video analysis"}
                    </button>

                    {error && (
                        <div className="mt-4 flex gap-2 rounded-2xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                            <AlertCircle size={18} />
                            {error}
                        </div>
                    )}
                </div>

                {result && (
                    <div className="result-panel mt-6">
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Processing summary</p>
                        <div className="mt-5 grid gap-4 sm:grid-cols-3">
                            <div>
                                <p className="text-3xl font-bold text-slate-950">{result.total_frames}</p>
                                <p className="text-sm text-slate-500">Frames scanned</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-slate-950">{result.detections.length}</p>
                                <p className="text-sm text-slate-500">Total detections</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-emerald-700">{plateCount}</p>
                                <p className="text-sm text-slate-500">Plates identified</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default VideoDetection;