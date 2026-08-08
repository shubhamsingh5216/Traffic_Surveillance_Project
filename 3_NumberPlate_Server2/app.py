from flask import Flask, request, jsonify
import os
import requests

import re

from detect import detect_license_plate

app = Flask(__name__)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

DJANGO_API = "http://127.0.0.1:8000/api/get_vehicle_details/"


@app.route("/")
def home():
    return {
        "message": "License Plate Detection Server Running"
    }


@app.route("/detect", methods=["POST"])
def detect():

    if "image" not in request.files:
        return jsonify({
            "error": "No image uploaded"
        }), 400

    image = request.files["image"]

    image_path = os.path.join(
        UPLOAD_FOLDER,
        image.filename
    )

    image.save(image_path)

    print("Image saved at:", image_path)

    result = detect_license_plate(image_path)

    print("Detection result:", result)

    if result is None:
        return jsonify({
            "error": "License plate not detected"
        }), 404

    plate_number = result["plate_number"]

    print("Original Plate:", repr(plate_number))

    # Clean the OCR output
    plate_number = re.sub(r'[^A-Z0-9]', '', plate_number.upper()).strip()

    # Common OCR correction:
    # If the 3rd character should be a digit (Indian format), replace O with 0.
    if len(plate_number) >= 4:
        plate_number = (
            plate_number[:2]
            + plate_number[2:4].replace("O", "0")
            + plate_number[4:]
        )

    print("Corrected Plate:", plate_number)
    print("Plate length:", len(plate_number))

    if plate_number == "":
        return jsonify({
            "error": "OCR failed"
        }), 400

    payload = {
    "vehicle_number": plate_number
    }
    
    print("Sending to Django:", payload)

    response = requests.post(
        DJANGO_API,
        json=payload
)
        
    print("Django status:", response.status_code)
    print("Django response:", response.text)


    return jsonify({
        "detected_plate": plate_number,
        "crop_path": result["crop_path"],
        "django_response": response.json()
    })


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )