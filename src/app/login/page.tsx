"use client";

import { useState } from "react";
import { loginAction } from "./action";
import { useRouter } from "next/navigation";
import './App.css'

export default function Page() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errMsg, setErrMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrMsg("");
    setIsLoading(true);

    const formData = new FormData();
    formData.append("username", username);
    formData.append("password", password);

    try {
      const result = await loginAction(formData);
      if (result.success) {
        localStorage.setItem("username", result.username);
        router.push("/dashboard");
      }
    } catch (error: any) {
      setErrMsg(error.message || "Terjadi kesalahan");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg">
      <div className="container">
        <div className="left">
          <h1>Sistem Pakar Diagnosa Kerusakan Komputer</h1>
          <p>
            Sistem cerdas untuk membantu mendeteksi kerusakan komputer
            berdasarkan gejala pengguna.
          </p>
        </div>

        <div className="right">
          <div className="form-container">
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
              <div className="input-group">
                <label>Username</label>
                <input
                  type="text"
                  placeholder="Masukkan username"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setErrMsg("");
                  }}
                />
              </div>

              <div className="input-group">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrMsg("");
                  }}
                />
              </div>

              {errMsg && <div className="error-message">{errMsg}</div>}

              <button className="btn" disabled={isLoading}>
                {isLoading ? "Loading..." : "Masuk"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}