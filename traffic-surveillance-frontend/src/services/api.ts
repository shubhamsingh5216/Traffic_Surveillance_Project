import axios from "axios";
import type { DetectionResponse, VehicleDetails, VideoResponse } from "../types/vehicle";

const imageApi = axios.create({
	baseURL: import.meta.env.VITE_IMAGE_API_URL ?? "http://127.0.0.1:5000",
	timeout: 120000,
});

const videoApi = axios.create({
	baseURL: import.meta.env.VITE_VIDEO_API_URL ?? "http://127.0.0.1:5001",
	timeout: 300000,
});

const registryApi = axios.create({
	baseURL: import.meta.env.VITE_REGISTRY_API_URL ?? "/registry-api",
	timeout: 30000,
});

export async function detectImage(file: File): Promise<DetectionResponse> {
	const formData = new FormData();
	formData.append("image", file);
	const { data } = await imageApi.post<DetectionResponse>("/detect", formData);
	return data;
}

export async function detectVideo(file: File): Promise<VideoResponse> {
	const formData = new FormData();
	formData.append("video", file);
	const { data } = await videoApi.post<VideoResponse>("/upload-video", formData);
	return data;
}

export async function lookupVehicle(vehicleNumber: string): Promise<VehicleDetails> {
	const { data } = await registryApi.post<VehicleDetails>("/get_vehicle_details/", {
		vehicle_number: vehicleNumber.trim().toUpperCase(),
	});
	return data;
}

export function getApiError(error: unknown, fallback = "The detection service could not complete the request.") {
	if (axios.isAxiosError(error)) {
		const message = error.response?.data?.error;
		if (typeof message === "string") return message;
		if (error.code === "ECONNABORTED") return "The request timed out. Try a smaller file.";
		if (!error.response) return "The detection service is unavailable. Check that the backend is running.";
	}
	return fallback;
}
