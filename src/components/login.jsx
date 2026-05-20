import { useState } from "react";

const ADMIN_USER = "admin";
const ADMIN_PASS = "password";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    setTimeout(() => {
      if (username === ADMIN_USER && password === ADMIN_PASS) {
        sessionStorage.setItem("isAuthenticated", "true");
        onLogin();
      } else {
        setError("اسم المستخدم أو كلمة المرور غلط");
        setLoading(false);
      }
    }, 600);
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <div style={styles.logo}>🛡️</div>
        <h2 style={styles.title}>تسجيل الدخول</h2>
        <p style={styles.subtitle}>لوحة التحكم</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>اسم المستخدم</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="أدخل اسم المستخدم"
              style={styles.input}
              required
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>كلمة المرور</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="أدخل كلمة المرور"
              style={styles.input}
              required
            />
          </div>

          {error && <p style={styles.error}>⚠️ {error}</p>}

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "جاري التحقق..." : "دخول"}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #1e1e2f 0%, #2d2d44 100%)",
    fontFamily: "Arial, sans-serif",
    direction: "rtl",
  },
  card: {
    background: "#fff",
    borderRadius: "16px",
    padding: "48px 40px",
    width: "100%",
    maxWidth: "380px",
    boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
    textAlign: "center",
  },
  logo: { fontSize: "48px", marginBottom: "12px" },
  title: { margin: "0 0 4px", fontSize: "24px", color: "#1e1e2f" },
  subtitle: { margin: "0 0 32px", color: "#888", fontSize: "14px" },
  form: { display: "flex", flexDirection: "column", gap: "16px" },
  field: { display: "flex", flexDirection: "column", gap: "6px", textAlign: "right" },
  label: { fontSize: "13px", fontWeight: "bold", color: "#444" },
  input: {
    padding: "12px 14px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "14px",
    outline: "none",
    transition: "border 0.2s",
    direction: "rtl",
  },
  button: {
    marginTop: "8px",
    padding: "13px",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  error: {
    color: "#e53e3e",
    background: "#fff5f5",
    border: "1px solid #fed7d7",
    borderRadius: "8px",
    padding: "10px",
    fontSize: "13px",
    margin: "0",
  },
};