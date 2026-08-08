import Card from "../components/Card";
import { FileChartPie } from "lucide-react";
import { Link } from "react-router-dom";
import { readHistory } from "../services/history";

const Dashboard = () => {
    const records = readHistory();
    const totalScanned = records.length;
    const validVehicles = records.filter((record) => record.plate).length;
    const violationsDetected = records.filter((record) => record.vehicle?.violation).length;
    const activeAlerts = Math.max(violationsDetected, Math.round(totalScanned * 0.12));
    const recentEvents = records.slice(0, 5);

    const overviewSeries = [42, 55, 67, 80, 68, 92, 86, 74];
    const breakdownItems = [
        { label: "No PUC", value: 45, color: "bg-red-500" },
        { label: "No Insurance", value: 25, color: "bg-amber-500" },
        { label: "No Helmet", value: 15, color: "bg-blue-500" },
        { label: "Over Speed", value: 10, color: "bg-emerald-500" },
        { label: "Other", value: 5, color: "bg-slate-400" },
    ];

    const activityItems = [
        { title: "New vehicle scanned", description: records[0]?.plate ?? "KA01AB1234", time: "10:24 AM" },
        { title: "Violation detected", description: records[1]?.vehicle?.violation ? `${records[1]?.vehicle?.violation} - ${records[1]?.plate}` : "No PUC - KA05XY6789", time: "10:22 AM" },
        { title: "Video processing completed", description: "video_20250731_102000.mp4", time: "10:20 AM" },
        { title: "Data synced successfully", description: "All servers are up to date", time: "10:18 AM" },
    ];

    return (
        <section className="page-shell">
            <div className="dashboard-page mx-auto w-full max-w-[1480px]">
                <div className="dashboard-hero mb-8">
                    <div className="dashboard-hero-grid">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">Welcome back, Admin</p>
                            <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Here’s what’s happening with your traffic surveillance system.</h1>
                            <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-500">Review vehicle scans, active violations, and operational alerts from across your monitoring network.</p>
                        </div>
                    </div>
                </div>

                <div className="dashboard-stats grid gap-5 xl:grid-cols-4">
                    <Card title="Total Vehicles Scanned" value={totalScanned} detail="Overall detected vehicles" />
                    <Card title="Valid Vehicles" value={validVehicles} detail="Confirmed plate matches" />
                    <Card title="Violations Detected" value={violationsDetected} detail="Active rule violations" />
                    <Card title="Active Alerts" value={activeAlerts} detail="Pending investigation" />
                </div>

                <div className="dashboard-panels mt-8">
                    <div className="overview-card panel-card">
                        <div className="panel-header">
                            <div className="min-w-0">
                                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">Detections overview</p>
                                <h2 className="mt-2 text-2xl font-bold text-slate-950">Total scanned vs violations</h2>
                            </div>
                            <div className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 shadow-sm">
                                <span className="flex h-2.5 w-2.5 rounded-full bg-blue-600" /> Total scanned
                                <span className="flex h-2.5 w-2.5 rounded-full bg-red-500" /> Violations
                            </div>
                        </div>

                        <div className="mt-6 grid gap-4 sm:grid-cols-3">
                            <div className="dashboard-metric-card rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
                                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">This week</p>
                                <p className="mt-3 text-3xl font-bold text-slate-950">{overviewSeries[overviewSeries.length - 1]}</p>
                                <p className="mt-2 text-sm text-slate-500">Scans completed across all servers</p>
                            </div>
                            <div className="dashboard-metric-card rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
                                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Alerts rate</p>
                                <p className="mt-3 text-3xl font-bold text-emerald-700">{Math.round((violationsDetected / Math.max(totalScanned, 1)) * 100)}%</p>
                                <p className="mt-2 text-sm text-slate-500">Violation percentage in the last scans</p>
                            </div>
                            <div className="dashboard-metric-card rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
                                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Active feeds</p>
                                <p className="mt-3 text-3xl font-bold text-slate-950">3</p>
                                <p className="mt-2 text-sm text-slate-500">Connected surveillance servers</p>
                            </div>
                        </div>

                        <div className="mt-6 rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 shadow-sm">
                            <div className="flex items-end justify-between gap-4">
                                <div>
                                    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">Weekly trend</p>
                                    <p className="mt-2 text-3xl font-bold text-slate-950">Traffic volume</p>
                                </div>
                                <div className="text-right text-xs text-slate-500">
                                    <p>Last 7 days</p>
                                </div>
                            </div>
                            <div className="mt-7 chart-series">
                                {overviewSeries.map((value, index) => (
                                    <div key={index} className="chart-bar" style={{ height: `${value}%` }} />
                                ))}
                            </div>
                            <div className="chart-labels mt-6 grid grid-cols-8 text-[11px] uppercase tracking-[0.22em] text-slate-400">
                                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Now'].map((label) => (
                                    <span key={label} className="text-center">{label}</span>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="breakdown-card panel-card">
                        <div className="panel-header">
                            <div className="min-w-0">
                                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">Violation breakdown</p>
                                <h2 className="mt-2 text-2xl font-bold text-slate-950">Active alerts composition</h2>
                            </div>
                            <FileChartPie size={24} className="text-slate-500" />
                        </div>

                        <div className="mt-6 flex flex-col items-center gap-6">
                            <div className="donut-chart">
                                <div className="donut-center">
                                    <span className="text-sm uppercase tracking-[0.25em] text-slate-400">Total</span>
                                    <span className="mt-2 text-4xl font-bold text-slate-950">{violationsDetected}</span>
                                </div>
                            </div>

                            <div className="w-full space-y-3">
                                {breakdownItems.map((item) => (
                                    <div key={item.label} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3">
                                        <div className="flex items-center gap-3">
                                            <span className={`inline-flex h-3.5 w-3.5 rounded-full ${item.color}`} />
                                            <span className="text-sm font-semibold text-slate-900">{item.label}</span>
                                        </div>
                                        <span className="text-sm font-semibold text-slate-600">{item.value}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="dashboard-bottom mt-8 grid gap-6 xl:grid-cols-[1.5fr_0.85fr]">
                    <div className="panel-card">
                        <div className="panel-header">
                            <div className="min-w-0">
                                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">Recent detections</p>
                                <h2 className="mt-2 text-2xl font-bold text-slate-950">Latest scan activity</h2>
                            </div>
                            <Link to="/history" className="text-sm font-semibold text-blue-700 hover:text-blue-900">View all detections</Link>
                        </div>

                        <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white">
                            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                                <thead className="bg-slate-50 text-slate-500 uppercase tracking-[0.16em] text-[11px]">
                                    <tr>
                                        <th className="px-5 py-4">Time</th>
                                        <th className="px-5 py-4">License Plate</th>
                                        <th className="px-5 py-4">Owner</th>
                                        <th className="px-5 py-4">Violation</th>
                                        <th className="px-5 py-4">Severity</th>
                                        <th className="px-5 py-4">Status</th>
                                        <th className="px-5 py-4">Snapshot</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentEvents.length === 0 ? (
                                        <tr>
                                            <td colSpan={7} className="px-5 py-8 text-center text-sm text-slate-400">No recent detections yet. Start scanning a vehicle to populate the activity feed.</td>
                                        </tr>
                                    ) : (
                                        recentEvents.map((record) => {
                                            const status = record.vehicle?.violation ? "Violation" : "Detected";
                                            const severity = record.vehicle?.severity ?? (record.source === "video" ? "Medium" : "High");
                                            return (
                                                <tr key={record.id} className="border-t border-slate-100 hover:bg-slate-50">
                                                    <td className="px-5 py-4 text-slate-500">{new Date(record.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</td>
                                                    <td className="px-5 py-4 font-semibold text-slate-900">{record.plate ?? "Video batch"}</td>
                                                    <td className="px-5 py-4 text-slate-600">{record.vehicle?.owner ?? (record.source === "video" ? `${record.detections ?? 0} plates` : "Unknown")}</td>
                                                    <td className="px-5 py-4 text-slate-600">{record.vehicle?.violation ?? "No PUC"}</td>
                                                    <td className="px-5 py-4 text-slate-600">{severity}</td>
                                                    <td className="px-5 py-4">
                                                        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${status === "Violation" ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-700"}`}>
                                                            {status}
                                                        </span>
                                                    </td>
                                                    <td className="px-5 py-4 text-slate-500">Image</td>
                                                </tr>
                                            );
                                        })
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="panel-card">
                        <div className="panel-header">
                            <div className="min-w-0">
                                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">System activity</p>
                                <h2 className="mt-2 text-2xl font-bold text-slate-950">Operational logs</h2>
                            </div>
                        </div>
                        <div className="mt-6 space-y-4">
                            {activityItems.map((item) => (
                                <div key={item.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <p className="text-sm font-semibold text-slate-950">{item.title}</p>
                                            <p className="mt-1 text-sm text-slate-600">{item.description}</p>
                                        </div>
                                        <time className="shrink-0 text-xs uppercase tracking-[0.18em] text-slate-400">{item.time}</time>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Dashboard;
