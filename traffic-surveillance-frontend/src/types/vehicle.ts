export interface VehicleDetails {
    owner?: string;
    father_name?: string;
    phone?: string;
    address?: string;
    vehicle_number?: string;
    manufacturer?: string;
    model?: string;
    dl_number?: string;
    violation?: string | null;
    severity?: string;
}

export interface DetectionResponse {
    detected_plate: string;
    crop_path: string;
    django_response: VehicleDetails;
}

export interface VideoDetection {
    frame: number;
    result?: DetectionResponse | { error: string; text?: string };
    error?: string;
}

export interface VideoResponse {
    total_frames: number;
    detections: VideoDetection[];
    error?: string;
}

export interface DetectionRecord {
    id: string;
    createdAt: string;
    source: "image" | "video";
    plate?: string;
    vehicle?: VehicleDetails;
    frames?: number;
    detections?: number;
}