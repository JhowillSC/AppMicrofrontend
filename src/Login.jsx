import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje("");

    try {
      const res = await axios.post(
        "https://convertidormonedaz-bmffhfdxfwdebvdc.brazilsouth-01.azurewebsites.net/api/demoUsuarios",
        { usuario, password },
        { headers: { "Content-Type": "application/json" } }
      );
      setMensaje(res.data.message || "✅ Login exitoso");
      console.log("Usuario autenticado:", res.data.user);
    } catch (err) {
      setMensaje(
        err.response
          ? err.response.data.error || "❌ Error en el login"
          : "⚠️ No se pudo conectar al servidor"
      );
    }
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "50px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "8px",
      }}
    >
      <h2>Acceso</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label>Usuario:</label>
          <input
            type="text"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label>Contraseña:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Ingresar
        </button>
      </form>
      {mensaje && (
        <p style={{ marginTop: "15px", fontWeight: "bold" }}>{mensaje}</p>
      )}
    </div>
  );
}
