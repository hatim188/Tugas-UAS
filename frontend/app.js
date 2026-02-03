const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", async (req, res) => {
    const response = await axios.get("http://backend:5000/absensi");

    let html = `
    <html>
    <head>
        <title>Absensi Karyawan</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                background: #f2f4f7;
                padding: 30px;
            }
            .container {
                max-width: 900px;
                margin: auto;
            }
            h1 {
                text-align: center;
                margin-bottom: 30px;
            }
            .card {
                background: white;
                padding: 20px;
                border-radius: 8px;
                margin-bottom: 30px;
                box-shadow: 0 2px 6px rgba(0,0,0,0.1);
            }
            label {
                display: block;
                margin-top: 10px;
            }
            input, select {
                width: 100%;
                padding: 8px;
                margin-top: 5px;
            }
            button {
                margin-top: 15px;
                padding: 10px 16px;
                background: #007bff;
                color: white;
                border: none;
                border-radius: 5px;
                cursor: pointer;
            }
            table {
                width: 100%;
                border-collapse: collapse;
                background: white;
                box-shadow: 0 2px 6px rgba(0,0,0,0.1);
            }
            th, td {
                padding: 12px;
                border-bottom: 1px solid #ddd;
                text-align: center;
            }
            th {
                background: #343a40;
                color: white;
            }
            .hadir { color: #28a745; font-weight: bold; }
            .izin { color: #ffc107; font-weight: bold; }
            .alpha { color: #dc3545; font-weight: bold; }
        </style>
    </head>
    <body>
    <div class="container">

        <h1>Absensi Karyawan</h1>

        <!-- FORM ABSENSI -->
        <div class="card">
            <h3>Input Absensi</h3>
            <form method="POST" action="/tambah">
                <label>Nama Karyawan</label>
                <input name="nama" required>

                <label>Status Kehadiran</label>
                <select name="status">
                    <option value="Hadir">Hadir</option>
                    <option value="Izin">Izin</option>
                    <option value="Alpha">Alpha</option>
                </select>

                <button type="submit">Simpan Absensi</button>
            </form>
        </div>

        <!-- TABEL ABSENSI -->
        <h3>Riwayat Absensi</h3>
        <table>
            <tr>
                <th>Tanggal</th>
                <th>Nama</th>
                <th>Status</th>
            </tr>
    `;

    response.data.forEach(a => {
        let cls = a.status === "Hadir" ? "hadir" : a.status === "Izin" ? "izin" : "alpha";
        html += `
        <tr>
            <td>${a.tanggal}</td>
            <td>${a.nama}</td>
            <td class="${cls}">${a.status}</td>
        </tr>
        `;
    });

    html += `
        </table>

    </div>
    </body>
    </html>
    `;

    res.send(html);
});

app.post("/tambah", async (req, res) => {
    await axios.post("http://backend:5000/absensi", {
        nama: req.body.nama,
        status: req.body.status
    });
    res.redirect("/");
});

app.listen(3000, () => {
    console.log("Frontend absensi aktif di port 3000");
});
