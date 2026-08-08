import type { DetectionRecord } from "../types/vehicle";

const STORAGE_KEY = "traffic-ai:detection-history";

export function readHistory(): DetectionRecord[] {
    try {
        const value = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
        return Array.isArray(value) ? value : [];
    } catch {
        return [];
    }
}

export function saveDetection(record: DetectionRecord) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...readHistory()].slice(0, 100)));
}

export function clearHistory() {
    localStorage.removeItem(STORAGE_KEY);
}
