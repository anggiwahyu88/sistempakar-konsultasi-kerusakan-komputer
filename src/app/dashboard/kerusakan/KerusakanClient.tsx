"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { saveKerusakan, deleteKerusakan } from "./action";

interface KerusakanItem {
  kdkerusakan: string;
  kerusakan: string;
  solusi: string;
}

interface Props {
  initialData: KerusakanItem[];
}

export default function KerusakanClient({ initialData }: Props) {
  const router = useRouter();

  const [data, setData] = useState<KerusakanItem[]>(initialData);
  const [kdKerusakan, setKdKerusakan] = useState("");
  const [kerusakan, setKerusakan] = useState("");
  const [solusi, setSolusi] = useState("");
  const [editId, setEditId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Sinkronisasi saat initialData berubah
  useEffect(() => {
    setData(initialData);
  }, [initialData]);

  const resetForm = () => {
    setKdKerusakan("");
    setKerusakan("");
    setSolusi("");
    setEditId("");
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData();
    formData.append("kdkerusakan", kdKerusakan.trim());
    formData.append("kerusakan", kerusakan.trim());
    formData.append("solusi", solusi.trim());
    if (editId) formData.append("editId", editId);

    try {
      await saveKerusakan(formData);
      resetForm();
      router.refresh();
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item: KerusakanItem) => {
    setEditId(item.kdkerusakan);
    setKdKerusakan(item.kdkerusakan);
    setKerusakan(item.kerusakan);
    setSolusi(item.solusi);
  };

  const handleDelete = async (kdkerusakan: string) => {
    if (!confirm("Yakin ingin menghapus data?")) return;
    try {
      await deleteKerusakan(kdkerusakan);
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
          <h1>Data Kerusakan</h1>
          <p>Kelola data kerusakan komputer</p>
        </div>
        <button onClick={resetForm}>Tambah Data</button>
      </div>

      {/* Tabel */}
      <div className="table-box">
        <table>
          <thead>
            <tr>
              <th>Kode</th>
              <th>Nama Kerusakan</th>
              <th>Solusi</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ textAlign: "center" }}>
                  Data kosong
                </td>
              </tr>
            ) : (
              data.map((item) => (
                <tr key={item.kdkerusakan}>
                  <td>{item.kdkerusakan}</td>
                  <td>{item.kerusakan}</td>
                  <td>{item.solusi}</td>
                  <td>
                    <button className="edit" onClick={() => handleEdit(item)}>
                      Edit
                    </button>
                    <button
                      className="delete"
                      onClick={() => handleDelete(item.kdkerusakan)}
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
        <h2>{editId ? "Edit Data Kerusakan" : "Tambah Data Kerusakan"}</h2>

        <div className="form-group">
          <label>Kode Kerusakan</label>
          <input
            type="text"
            placeholder="K001"
            value={kdKerusakan}
            disabled={!!editId}
            onChange={(e) => setKdKerusakan(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Nama Kerusakan</label>
          <input
            type="text"
            placeholder="Masukkan kerusakan"
            value={kerusakan}
            onChange={(e) => setKerusakan(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Solusi</label>
          <textarea
            placeholder="Masukkan solusi"
            value={solusi}
            onChange={(e) => setSolusi(e.target.value)}
            required
          />
        </div>

        {error && <div className="error-message">{error}</div>}

        <div style={{ display: "flex", gap: "10px" }}>
          <button className="save" type="submit" disabled={loading}>
            {loading ? "Loading..." : editId ? "Update Data" : "Simpan Data"}
          </button>
        </div>
      </form>
    </div>
  );
}