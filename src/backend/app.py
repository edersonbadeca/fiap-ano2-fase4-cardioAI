"""
CardioIA API Module

This module provides a Flask-based REST API for cardiovascular disease prediction
using a pre-trained VGG16 neural network model. It handles image uploads and
returns predictions for cardiac imaging analysis.

Author: CardioIA Team
Version: 1.0
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
import numpy as np
from PIL import Image
import io

app: Flask = Flask(__name__)
CORS(app)  # Enable requests from Mobile App (Cross-Origin)

# Configuration
MODEL_PATH: str = "cardio_ia_vgg16.h5"  # We use the best model
print(f"Loading model from: {MODEL_PATH}...")
try:
    model: tf.keras.models.Model | None = tf.keras.models.load_model(MODEL_PATH)
    print("Model loaded successfully!")
except Exception as e:
    print(f"Error loading model: {e}")
    # Create a dummy model for testing only if the file does not exist
    model = None


def prepare_image(image_bytes: bytes) -> np.ndarray:
    """
    Preprocesses the image for compatibility with the VGG16 model.

    Performs necessary transformations on the input format:
    - Converts to RGB
    - Resizes to 224x224 pixels
    - Normalizes values to 0-1
    - Adds batch dimension

    Args:
        image_bytes: Bytes of the loaded image

    Returns:
        np.ndarray: Prepared array with shape (1, 224, 224, 3) ready for prediction

    Raises:
        IOError: If the image cannot be processed
    """
    img: Image.Image = Image.open(io.BytesIO(image_bytes))
    img = img.convert("RGB")
    img = img.resize((224, 224))
    img_array: np.ndarray = np.array(img)
    img_array = img_array / 255.0  # Normalization
    img_array = np.expand_dims(img_array, axis=0)  # Batch dimension
    return img_array


@app.route("/", methods=["GET"])
def index() -> dict:
    """
    API status endpoint.

    Returns a JSON indicating that the API is operational.

    Returns:
        dict: Dictionary with API status and information
    """
    return jsonify({"status": "online", "system": "CardioIA API v1.0"})


@app.route("/predict", methods=["POST"])
def predict() -> tuple[dict, int]:
    """
    Cardiovascular disease prediction endpoint.

    Receives a chest X-ray image and returns the prediction
    classified as PNEUMONIA or NORMAL with confidence level.

    Request:
        Multipart/form-data file with key 'file' containing the image

    Returns:
        tuple[dict, int]: JSON with prediction and HTTP status code
            - label: Classification (PNEUMONIA or NORMAL)
            - confidence: Confidence percentage
            - score_raw: Raw model score (0-1)

    Status Codes:
        200: Prediction made successfully
        400: No file sent
        500: Server error or model not loaded
    """
    if "file" not in request.files:
        return jsonify({"error": "No file sent"}), 400

    file = request.files["file"]

    try:
        if model is None:
            return jsonify({"error": "Model not loaded on server"}), 500

        img_prepared: np.ndarray = prepare_image(file.read())

        prediction: np.ndarray = model.predict(img_prepared)
        score: float = float(prediction[0][0])

        label: str = "PNEUMONIA" if score > 0.5 else "NORMAL"
        confidence: float = score if score > 0.5 else 1 - score

        return jsonify(
            {
                "label": label,
                "confidence": f"{confidence * 100:.2f}%",
                "score_raw": score,
            }
        )

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=8080)

