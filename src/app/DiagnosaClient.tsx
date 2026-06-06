"use client";

import { useState } from "react";
import { diagnosaAction } from "./action";

interface GejalaOption {
  kdgejala: string;
  nama: string;
}

interface Props {
  gejalaList: GejalaOption[];
}

export default function DiagnosaClient({ gejalaList }: Props) {
  const [selectedGejala, setSelectedGejala] = useState<string[]>([]);
  const [hasil, setHasil] = useState<any>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCheckbox = (kdgejala: string) => {
    setSelectedGejala((prev) =>
      prev.includes(kdgejala)
        ? prev.filter((item) => item !== kdgejala)
        : [...prev, kdgejala]
    );
    setHasil(null);
    setError("");
  };

  const handleDiagnosa = async () => {
    if (selectedGejala.length === 0) {
      setError("Pilih minimal satu gejala terlebih dahulu.");
      setHasil(null);
      return;
    }

    setLoading(true);
    setError("");
    setHasil(null);

    try {
      const result = await diagnosaAction(selectedGejala);
      setHasil(result);
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan saat diagnosa.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="diagnosa-container">
      {/* Panel Pilih Gejala */}
      <div className="card">
        <h2>Pilih Gejala</h2>
        <p className="subtitle">Centang gejala yang dialami</p>
        <div className="checkbox-group">
          {gejalaList.map((gejala) => (
            <label className="checkbox-item" key={gejala.kdgejala}>
              <input
                type="checkbox"
                checked={selectedGejala.includes(gejala.kdgejala)}
                onChange={() => handleCheckbox(gejala.kdgejala)}
              />
              {gejala.nama}
            </label>
          ))}
        </div>
        <button
          className="diagnosa-btn"
          onClick={handleDiagnosa}
          disabled={loading}
        >
          {loading ? "Memproses..." : "Diagnosa Sekarang"}
        </button>
      </div>

      {/* Panel Hasil Diagnosa */}
      <div className="card hasil-card">
        <h2>Hasil Diagnosa</h2>
        <p className="subtitle">Hasil kerusakan dan solusi</p>

        {error && (
          <div className="error-box">
            <p>{error}</p>
          </div>
        )}

        {hasil && (
          <>
            <div className="hasil-box">
              <h3>Kerusakan:</h3>
              <p>{hasil.kerusakan}</p>
              <p className="confidence">
                Tingkat keyakinan: {hasil.confidencePercent}% (
                {hasil.matchCount}/{hasil.totalGejala} gejala cocok)
              </p>
              {hasil.gejalaCocok.length > 0 && (
                <p className="matched-gejala">
                  Gejala yang cocok: {hasil.gejalaCocok.join(", ")}
                </p>
              )}
            </div>
            <div className="hasil-box">
              <h3>Solusi:</h3>
              <p style={{ whiteSpace: "pre-line" }}>{hasil.solusi}</p>
            </div>
          </>
        )}

        {!hasil && !error && (
          <div className="placeholder">
            Belum ada diagnosa. Pilih gejala dan tekan tombol di samping.
          </div>
        )}
      </div>
    </div>
  );
}