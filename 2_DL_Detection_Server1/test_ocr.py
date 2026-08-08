import cv2
import pytesseract

# Tell pytesseract where Tesseract is installed
pytesseract.pytesseract.tesseract_cmd = (
    r"C:\Program Files\Tesseract-OCR\tesseract.exe"
)

# Replace this with your image path
image_path = r"C:\Users\shubh\Pictures\Screenshots\Screenshot 2026-07-29 225031.png"

# Read image
image = cv2.imread(image_path)

if image is None:
    print("Image not found!")
    exit()

# Convert to grayscale
gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

# OCR
text = pytesseract.image_to_string(gray)

print("Detected Text:\n")
print(text)