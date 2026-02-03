from flask import Flask, request, jsonify
from pymongo import MongoClient
from datetime import datetime

app = Flask(__name__)

client = MongoClient("mongodb://mongo:27017/")
db = client["absensi_db"]
absensi_col = db["absensi"]

@app.route("/")
def home():
    return {"status": "Backend absensi aktif"}

# TAMBAH ABSENSI
@app.route("/absensi", methods=["POST"])
def tambah_absensi():
    data = request.json
    data["tanggal"] = datetime.now().strftime("%Y-%m-%d")
    absensi_col.insert_one(data)
    return {"status": "Absensi tersimpan"}

# AMBIL DATA ABSENSI
@app.route("/absensi", methods=["GET"])
def get_absensi():
    data = list(absensi_col.find({}, {"_id": 0}))
    return jsonify(data)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
