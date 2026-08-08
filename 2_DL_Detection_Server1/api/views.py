from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Vehicle, VehicleViolation, DrivingLicense

import os
import cv2
import pytesseract

from django.conf import settings
from django.core.files.storage import FileSystemStorage

from rest_framework.decorators import api_view
from rest_framework.response import Response

import re

pytesseract.pytesseract.tesseract_cmd = (
    r"C:\Program Files\Tesseract-OCR\tesseract.exe"
)

@api_view(["POST"])
def get_vehicle_details(request):

    vehicle_number = request.data.get("vehicle_number")

    try:
        vehicle = Vehicle.objects.get(vehicle_number=vehicle_number)

        dl = DrivingLicense.objects.get(person=vehicle.person)

        violation = VehicleViolation.objects.filter(
            vehicle=vehicle,
            is_resolved=False
        ).first()

        return Response({
            "owner": vehicle.person.full_name,
            "vehicle_number": vehicle.vehicle_number,
            "manufacturer": vehicle.manufacturer,
            "model": vehicle.model,
            "dl_number": dl.dl_number,
            "violation": violation.violation_type if violation else None,
            "severity": violation.severity if violation else "GREEN"
        })

    except Vehicle.DoesNotExist:
        return Response({
            "error": "Vehicle not found"
        }, status=404)

@api_view(["POST"])
def get_data_from_license_image(request):

    image_path = request.data.get("image_path")

    if not image_path:
        return Response({"error": "No image path provided"}, status=400)

    image = cv2.imread(image_path)

    if image is None:
        return Response({"error": "Image not found"}, status=400)

    # Convert to grayscale
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

    # Perform OCR
    text = pytesseract.image_to_string(gray)

    text = (
    text.replace("@", "0")
        .replace("O", "0")
        .replace("I", "1")
        .replace("|", "1")
)

    # Extract Driving Licence Number
    pattern = r"[A-Z]{2}[0-9A-Z]{8,15}"
    match = re.search(pattern, text)

    dl_number = match.group() if match else None

    try:
        license = DrivingLicense.objects.get(dl_number=dl_number)

        person = license.person

        vehicle = Vehicle.objects.get(person=person)

        violation = VehicleViolation.objects.filter(
            vehicle=vehicle,
            is_resolved=False
        ).first()

        return Response({
            "owner": person.full_name,
            "father_name": person.father_name,
            "phone": person.phone,
            "address": person.address,

            "dl_number": license.dl_number,
            "vehicle_number": vehicle.vehicle_number,
            "manufacturer": vehicle.manufacturer,
            "model": vehicle.model,

            "violation": violation.violation_type if violation else None,
            "severity": violation.severity if violation else "GREEN"
    })

    except DrivingLicense.DoesNotExist:
        return Response(
            {"error": "Driving License not found"},
            status=404
    )

    except Vehicle.DoesNotExist:
        return Response(
            {"error": "Vehicle not found"},
            status=404
    )