import cv2
import os
import requests

SERVER2_API = "http://127.0.0.1:5000/detect"

TEMP_FOLDER = "temp"
os.makedirs(TEMP_FOLDER, exist_ok=True)


def process_video(video_path):

    cap = cv2.VideoCapture(video_path)

    if not cap.isOpened():
        return {"error": "Unable to open video"}

    total_frames = 0
    detections = []

    while True:

        success, frame = cap.read()

        if not success:
            break

        total_frames += 1

        if total_frames % 10 != 0:
            continue

        print(f"Processing Frame {total_frames}")

        frame_path = os.path.join(
            TEMP_FOLDER,
            f"frame_{total_frames}.jpg"
        )

        cv2.imwrite(frame_path, frame)

        try:
            with open(frame_path, "rb") as image:

                response = requests.post(
                    SERVER2_API,
                    files={"image": image},
                    timeout=30
                )

                if response.status_code == 200:
                    try:
                        result = response.json()
                    except ValueError:
                        result = {
                            "error": "Server2 returned invalid JSON",
                            "text": response.text
                        }
                else:
                    result = {
                        "error": f"HTTP {response.status_code}",
                        "text": response.text
                    }

                detections.append({
                    "frame": total_frames,
                    "result": result
                })

        except Exception as e:

            detections.append({
                "frame": total_frames,
                "error": str(e)
            })

    cap.release()

    return {
        "total_frames": total_frames,
        "detections": detections
    }