import { useState } from "react";
import type { FormEvent } from "react";
import { AlertCircle, Search, ShieldCheck } from "lucide-react";
import { getApiError, lookupVehicle } from "../services/api";
import type { VehicleDetails } from "../types/vehicle";

export default function VehicleLookup() {
    const [vehicleNumber, setVehicleNumber] = useState("");
    const [vehicle, setVehicle] = useState<VehicleDetails | null>(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function submit(event: FormEvent) {
        event.preventDefault();
        if (!vehicleNumber.trim()) return;
        setLoading(true);
        setError("");
        setVehicle(null);
        try {
            setVehicle(await lookupVehicle(vehicleNumber));
        } catch (requestError) {
            setError(getApiError(requestError, "No registered vehicle was found."));
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="page-shell">
            <div className="mx-auto w-full max-w-6xl">
                <div className="mb-8">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">Server 1 registry</p>
                    <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">Vehicle lookup</h1>
                    <p className="mt-2 text-slate-500">Query the Django registry directly for ownership, vehicle, and active violation details.</p>
                </div>

                <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                    <form onSubmit={submit} className="form-panel">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                            <ShieldCheck size={24} />
                        </div>
                        <label htmlFor="vehicle-number" className="mt-6 block text-sm font-semibold text-slate-800">Vehicle registration number</label>
                        <input
                            id="vehicle-number"
                            value={vehicleNumber}
                            onChange={(event) => setVehicleNumber(event.target.value.toUpperCase())}
                            placeholder="e.g. MH12AB1234"
                            className="input-field mt-2 w-full"
                        />
                        <button
                            type="submit"
                            disabled={!vehicleNumber.trim() || loading}
                            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-700 px-4 py-3 font-semibold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300"
                        >
                            <Search size={18} />
                            {loading ? "Checking registry..." : "Lookup vehicle"}
                        </button>
                        {error && (
                            <div className="mt-4 flex gap-2 rounded-2xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                                <AlertCircle size={18} className="shrink-0" />
                                {error}
                            </div>
                        )}
                    </form>

                    <div className="result-panel">
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Registry response</p>
                        {!vehicle ? (
                            <div className="flex min-h-[240px] items-center justify-center text-center text-sm text-slate-400">Enter a registration number to retrieve Server 1 data.</div>
                        ) : (
                            <div className="mt-6 space-y-6">
                                <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                                    <div>
                                        <p className="text-xs uppercase tracking-wider text-slate-400">Registration</p>
                                        <p className="mt-1 text-3xl font-black tracking-widest text-slate-950">{vehicle.vehicle_number}</p>
                                    </div>
                                    <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${vehicle.severity === "GREEN" ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
                                        {vehicle.severity ?? "UNKNOWN"}
                                    </span>
                                </div>

                                <div className="grid gap-5 sm:grid-cols-2">
                                    {[
                                        ["Owner", vehicle.owner],
                                        ["Manufacturer", vehicle.manufacturer],
                                        ["Model", vehicle.model],
                                        ["Driving licence", vehicle.dl_number],
                                        ["Violation", vehicle.violation ?? "No active violation"],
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
}