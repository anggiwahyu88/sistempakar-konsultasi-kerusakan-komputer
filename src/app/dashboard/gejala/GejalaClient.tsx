"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { saveGejala, deleteGejala } from "./action"

interface GejalaItem {
  kdgejala: string;
  gejala: string;
  kategori: string;
}

interface Props {
  initialData: GejalaItem[];
}

export default function GejalaClient({ initialData }: Props) {
  const router = useRouter();

  const [data, setData] = useState<GejalaItem[]>(initialData);
  const [kdGejala, setKdGejala] = useState("");
  const [gejala, setGejala] = useState("");
  const [editId, setEditId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setData(initialData);
  }, [initialData]);

  const resetForm = () => {
    setKdGejala("");
    setGejala("");
    setEditId("");
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData();
    formData.append("kdgejala", kdGejala.trim());
    formData.append("gejala", gejala.trim());
    formData.append("kategori", "Umum"); 
    if (editId) formData.append("editId", editId);

    try {
      await saveGejala(formData);
      resetForm();
      router.refresh();
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item: GejalaItem) => {
    setEditId(item.kdgejala);
    setKdGejala(item.kdgejala);
    setGejala(item.gejala);
  };

  const handleDelete = async (kdgejala: string) => {
    if (!confirm("Yakin ingin menghapus data?")) return;
    try {
      await deleteGejala(kdgejala);
      router.refresh();
    } catch (err: any) {
      alert(err.message || "Gagal menghapus");
    }
  };

  return (
    <div className="page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1>Data Gejala</h1>
          <p>Kelola data gejala kerusakan komputer</p>
        </div>
        <button onClick={resetForm}>Tambah Data</button>
      </div>

      {/* Tabel */}
      <div className="table-box">
        <table>
          <thead>
            <tr>
              <th>Kode</th>
              <th>Nama Gejala</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={3} style={{ textAlign: "center" }}>
                  Data kosong
                </td>
              </tr>
            ) : (
              data.map((item) => (
                <tr key={item.kdgejala}>
                  <td>{item.kdgejala}</td>
                  <td>{item.gejala}</td>
                  <td>
                    <button className="edit" onClick={() => handleEdit(item)}>
                      Edit
                    </button>
                    <button
                      className="delete"
                      onClick={() => handleDelete(item.kdgejala)}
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

      {/* Form */}
      <form onSubmit={handleSubmit} className="form-box">
        <h2>{editId ? "Edit Data Gejala" : "Tambah Data Gejala"}</h2>

        <div className="form-group">
          <label>Kode Gejala</label>
          <input
            type="text"
            placeholder="G001"
            value={kdGejala}
            disabled={!!editId}
            onChange={(e) => setKdGejala(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Nama Gejala</label>
          <input
            type="text"
            placeholder="Masukkan gejala"
            value={gejala}
            onChange={(e) => setGejala(e.target.value)}
            required
          />
        </div>

        {error && <div className="error-message">{error}</div>}

        <button className="save" type="submit" disabled={loading}>
          {loading ? "Loading..." : editId ? "Update Data" : "Simpan Data"}
        </button>
      </form>
    </div>
  );
}