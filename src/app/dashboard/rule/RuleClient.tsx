"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { saveRule, deleteRule } from "./action";

interface GejalaOption {
  kdgejala: string;
  nama: string;
}

interface KerusakanOption {
  kdkerusakan: string;
  nama: string;
}

interface RuleItem {
  kdrule: string;
  kdkerusakan: string;
  kerusakan: string;
  gejala: string[]; 
  namaGejala: string[];
}

interface Props {
  initialRules: RuleItem[];
  gejalas: GejalaOption[];
  kerusakans: KerusakanOption[];
}

export default function RuleClient({
  initialRules,
  gejalas,
  kerusakans,
}: Props) {
  const router = useRouter();

  const [dataRule, setDataRule] = useState<RuleItem[]>(initialRules);
  const [kode, setKode] = useState("");
  const [selectedGejala, setSelectedGejala] = useState<string[]>([]);
  const [kerusakan, setKerusakan] = useState("");
  const [editId, setEditId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setDataRule(initialRules);
  }, [initialRules]);

  const resetForm = () => {
    setKode("");
    setSelectedGejala([]);
    setKerusakan("");
    setEditId("");
    setError("");
  };

  const handleCheckbox = (kdgejala: string) => {
    setSelectedGejala((prev) =>
      prev.includes(kdgejala)
        ? prev.filter((item) => item !== kdgejala)
        : [...prev, kdgejala]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData();
    formData.append("kdrule", kode.trim());
    formData.append("kdkerusakan", kerusakan);
    selectedGejala.forEach((g) => formData.append("kdgejala", g));
    if (editId) formData.append("editId", editId);

    try {
      await saveRule(formData);
      resetForm();
      router.refresh(); 
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item: RuleItem) => {
    setEditId(item.kdrule);
    setKode(item.kdrule);
    setSelectedGejala(item.gejala);
    setKerusakan(item.kdkerusakan);
  };

  const handleDelete = async (kdrule: string) => {
    if (!confirm("Yakin ingin menghapus data?")) return;
    try {
      await deleteRule(kdrule);
      router.refresh();
    } catch (err: any) {
      alert(err.message || "Gagal menghapus");
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Data Rule</h1>
          <p>Kelola rule sistem pakar</p>
        </div>
        <button onClick={resetForm}>Tambah Data</button>
      </div>

      <div className="table-box">
        <table>
          <thead>
            <tr>
              <th>Kode</th>
              <th>Gejala</th>
              <th>Kerusakan</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {dataRule.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ textAlign: "center" }}>
                  Data kosong
                </td>
              </tr>
            ) : (
              dataRule.map((item) => (
                <tr key={item.kdrule}>
                  <td>{item.kdrule}</td>
                  <td>{item.namaGejala.join(", ")}</td>
                  <td>{item.kerusakan}</td>
                  <td>
                    <button className="edit" onClick={() => handleEdit(item)}>
                      Edit
                    </button>
                    <button
                      className="delete"
                      onClick={() => handleDelete(item.kdrule)}
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <form onSubmit={handleSubmit} className="form-box">
        <h2>{editId ? "Edit Data Rule" : "Tambah Data Rule"}</h2>

        <div className="form-group">
          <label>Kode Rule</label>
          <input
            type="text"
            placeholder="R001"
            value={kode}
            disabled={!!editId}
            onChange={(e) => setKode(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Pilih Gejala</label>
          <div className="checkbox-group">
            {gejalas.map((item) => (
              <label className="checkbox-item" key={item.kdgejala}>
                <input
                  type="checkbox"
                  name="kdgejala"
                  value={item.kdgejala}
                  checked={selectedGejala.includes(item.kdgejala)}
                  onChange={() => handleCheckbox(item.kdgejala)}
                />
                <span>{item.nama}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>Pilih Kerusakan</label>
          <select
            value={kerusakan}
            onChange={(e) => setKerusakan(e.target.value)}
            required
          >
            <option value="">-- Pilih Kerusakan --</option>
            {kerusakans.map((item) => (
              <option key={item.kdkerusakan} value={item.kdkerusakan}>
                {item.nama}
              </option>
            ))}
          </select>
        </div>

        {error && <div className="error-message">{error}</div>}

        <button className="save" type="submit" disabled={loading}>
          {loading ? "Loading..." : editId ? "Update Data" : "Simpan Data"}
        </button>
      </form>
    </div>
  );
}