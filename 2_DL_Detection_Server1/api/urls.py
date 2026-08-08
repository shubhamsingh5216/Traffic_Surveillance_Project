from django.urls import path
from .views import get_vehicle_details, get_data_from_license_image

urlpatterns = [
    path(
        "get_vehicle_details/",
        get_vehicle_details
    ),
    path(
        "get_data_from_license_image/",
        get_data_from_license_image,
        name="ocr",
    ),
]