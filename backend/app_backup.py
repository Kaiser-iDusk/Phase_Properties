import os
import uuid
import base64
from flask import Flask, request, jsonify
from flask_cors import CORS
from solver import solve, save_plot

app = Flask(__name__)
CORS(app)

# Ensure results directory exists
os.makedirs('results', exist_ok=True)

@app.route("/api/v1/solve", methods=["POST"])
def phase_envelope():

    data = request.json
    z = data.get("composition")

    if z is None:
        return jsonify({"error": "composition required"}), 400

    comp = [float(z[0]), float(z[1]), float(z[2])]

    if(comp[0] + comp[1] + comp[2] != 1.0):
        return jsonify({"error": "composition must sum to 1"}), 400

    result = solve(comp)

    # Generate hashcode for the file
    hashcode = str(uuid.uuid4())
    filename = f"{hashcode}.png"
    filepath = os.path.join('results', filename)

    # Save the plot
    if result and len(result) > 0:
        data = result[0]
        save_plot(
            data["T_range_L"],
            data["bubble_pcs_L"],
            data["T_range_R"],
            data["dew_pcs_R"],
            data["bubble_pr_L"],
            data["dew_pr_R"],
            data["Te_pcs"],
            data["Pe_pcs"],
            data["Te_pr"],
            data["Pe_pr"],
            filepath
        )

    # Read the saved image and encode as base64
    image_b64 = ""
    if os.path.exists(filepath):
        with open(filepath, "rb") as img_file:
            image_b64 = base64.b64encode(img_file.read()).decode("utf-8")

    return jsonify({
        "hashcode": hashcode,
        "imageData": image_b64
    })

@app.route("/", methods=["GET", "POST"])
def index():
    return "EOS Solver API is running..."


if __name__ == "__main__":
    app.run(debug=True)