import os
import cv2
import pytesseract
from ultralytics import YOLO

import re

# Tesseract Path (Windows)
pytesseract.pytesseract.tesseract_cmd = r"C:\Program Files\Tesseract-OCR\tesseract.exe"

# Load YOLO model
model = YOLO("models/license_plate_detector.pt")


def detect_license_plate(image_path):

    image = cv2.imread(image_path)

    if image is None:
        raise Exception("Image not found")

    os.makedirs("crops", exist_ok=True)

    results = model.predict(
        source=image,
        conf=0.25,
        imgsz=640,
        verbose=False
    )

    for result in results:

        boxes = result.boxes

        if len(boxes) == 0:
            return None

        box = boxes[0]

        x1, y1, x2, y2 = map(int, box.xyxy[0])

        padding = 10

        h, w = image.shape[:2]

        x1 = max(0, x1 - padding)
        y1 = max(0, y1 - padding)
        x2 = min(w, x2 + padding)
        y2 = min(h, y2 + padding)

        crop = image[y1:y2, x1:x2]

        crop_path = "crops/license_plate.jpg"

        cv2.imwrite(crop_path, crop)

        # OCR
        gray = cv2.cvtColor(crop, cv2.COLOR_BGR2GRAY)

        # Enlarge image
        gray = cv2.resize(gray, None, fx=4, fy=4, interpolation=cv2.INTER_CUBIC)

        # Remove noise
        gray = cv2.bilateralFilter(gray, 11, 17, 17)

        # Threshold
        _, thresh = cv2.threshold(
            gray,
            0,
            255,
            cv2.THRESH_BINARY + cv2.THRESH_OTSU
        )

        cv2.imwrite("crops/preprocessed_plate.jpg", thresh)

        config = (
            "--oem 3 "
            "--psm 7 "
            "-c tessedit_char_whitelist=ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
        )

        text = pytesseract.image_to_string(
            thresh,
            config=config
        )

        # Clean OCR output
        text = text.upper()
        text = text.strip()
        text = re.sub(r'[^A-Z0-9]', '', text)

        print("OCR:", text)

        return {
            "plate_number": text,
            "crop_path": crop_path
        }

    return None