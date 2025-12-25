from flask import Flask, request, jsonify
import pandas as pd
from insights import generate_insights

app = Flask(__name__)

@app.route("/analyze", methods=["POST"])
def analyze():
    data = request.json
    df = pd.DataFrame(data)
    insights = generate_insights(df)
    return jsonify(insights)

app.run(port=5001)
