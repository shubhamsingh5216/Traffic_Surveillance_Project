import { useState } from "react";
import { AlertCircle, CheckCircle2, FileImage, LoaderCircle, Upload } from "lucide-react";
import { detectImage, getApiError } from "../services/api";
import { saveDetection } from "../services/history";
import type { DetectionResponse } from "../types/vehicle";

const ImageDetection = () => {
    const [file, setFile] = useState<File | null>(null);
    const [result, setResult] = useState<DetectionResponse | null>(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function submit() {
        if (!file) return;
        setLoading(true);
        setError("");
        setResult(null);
        try {
            const detection = await detectImage(file);
            setResult(detection);
            saveDetection({ id: crypto.randomUUID(), createdAt: new Date().toISOString(), source: "image", plate: detection.detected_plate, vehicle: detection.django_response });
        } catch (requestError) {
            setError(getApiError(requestError, "No vehicle could be identified in this image."));
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="page-shell">
            <div className="mx-auto w-full max-w-6xl">
                <div className="mb-8">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">Plate intelligence</p>
                    <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">Image detection</h1>
                    <p className="mt-2 text-slate-500">Upload a road image to identify a license plate and retrieve its registered vehicle record.</p>
                </div>

                <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
                    <div className="section-card">
                        <label htmlFor="image-upload" className="upload-dropzone flex min-h-[260px] cursor-pointer flex-col items-center justify-center rounded-[1.75rem] border border-dashed border-slate-300 bg-slate-50 px-6 text-center transition hover:border-blue-400 hover:bg-blue-50/40">
                            <FileImage size={34} className="text-blue-700" />
                            <span className="mt-4 text-lg font-semibold text-slate-900">{file ? file.name : "Choose a JPG or PNG image"}</span>
                            <span className="mt-2 text-sm text-slate-500">The file is sent directly to the plate detection service.</span>
                            <input id="image-upload" type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(event) => setFile(event.target.files?.[0] ?? null)} />
                        </label>
                        <button
                            type="button"
                            disabled={!file || loading}
                            onClick={submit}
                            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300"
                        >
                            {loading ? <LoaderCircle className="animate-spin" size={18} /> : <Upload size={18} />}
                            {loading ? "Analyzing image..." : "Run detection"}
                        </button>
                        {error && (
                            <div className="mt-4 flex gap-2 rounded-2xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                                <AlertCircle size={18} className="shrink-0" />
                                {error}
                            </div>
                        )}
                    </div>

                    <div className="result-panel">
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Detection result</p>
                        {!result ? (
                            <div className="flex min-h-[260px] items-center justify-center text-center text-sm text-slate-400">Your verified plate and vehicle record will appear here.</div>
                        ) : (
                            <div className="mt-6 space-y-6">
                                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
                                    <CheckCircle2 size={18} /> Detection complete
                                </div>
                                <p className="mt-4 text-4xl font-black tracking-[0.12em] text-slate-950">{result.detected_plate}</p>
                                <div className="grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
                                    {[
                                        ["Owner", result.django_response.owner],
                                        ["Vehicle", result.django_response.model],
                                        ["Make", result.django_response.manufacturer],
                                        ["Violation", result.django_response.violation ?? "None reported"],
                                        ["Severity", result.django_response.severity ?? "GREEN"],
                                        ["DL number", result.django_response.dl_number],
                                    ].map(([label, value]) => (
                                        <div key={label}>
                                            <p className="text-xs uppercase tracking-wider text-slate-400">{label}</p>
                                            <p className="mt-1 font-semibold text-slate-800">{value || "Not available"}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ImageDetection;