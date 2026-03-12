import { useState } from "react";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({ email: "", password: "" });
  const [touched, setTouched] = useState({ email: false, password: false });

  const validate = (name, value) => {
    if (name === "email") {
      if (!value) return "El correo es obligatorio";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Correo inválido";
    }
    if (name === "password") {
      if (!value) return "La contraseña es obligatoria";
      if (value.length < 6) return "Mínimo 6 caracteres";
    }
    return "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (touched[name]) {
      setErrors({ ...errors, [name]: validate(name, value) });
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched({ ...touched, [name]: true });
    setErrors({ ...errors, [name]: validate(name, value) });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validar todo al enviar
    const emailError = validate("email", form.email);
    const passwordError = validate("password", form.password);
    setErrors({ email: emailError, password: passwordError });
    setTouched({ email: true, password: true });

    if (emailError || passwordError) return;

    console.log("Iniciando sesión con:", form);
    alert("¡Sesión iniciada correctamente!");
  };

  const isFormValid = !errors.email && !errors.password && form.email && form.password;

  return (
    <div style={styles.overlay}>
      <div style={styles.card}>
        <h2 style={styles.title}>Bienvenido</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Email */}
          <div style={styles.inputWrapper}>
            <label style={styles.label}>Correo electrónico</label>
            <div style={{
              ...styles.inputBox,
              borderColor: touched.email && errors.email ? "#e53935" : touched.email && !errors.email ? "#43a047" : "#ccc"
            }}>
              <span style={styles.icon}>✉️</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                onBlur={handleBlur}
                style={styles.input}
                placeholder="ejemplo@correo.com"
              />
              {touched.email && !errors.email && <span style={styles.valid}>✔</span>}
            </div>
            {touched.email && errors.email && (
              <span style={styles.errorMsg}>⚠ {errors.email}</span>
            )}
          </div>

          {/* Password */}
          <div style={styles.inputWrapper}>
            <label style={styles.label}>Contraseña</label>
            <div style={{
              ...styles.inputBox,
              borderColor: touched.password && errors.password ? "#e53935" : touched.password && !errors.password ? "#43a047" : "#ccc"
            }}>
              <span style={styles.icon}>🔒</span>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                onBlur={handleBlur}
                style={styles.input}
                placeholder="Mínimo 6 caracteres"
              />
              <span style={styles.eyeIcon} onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? "🙈" : "👁️"}
              </span>
            </div>
            {touched.password && errors.password && (
              <span style={styles.errorMsg}>⚠ {errors.password}</span>
            )}
            {/* Barra de fortaleza */}
            {form.password && (
              <div style={styles.strengthBar}>
                <div style={{
                  ...styles.strengthFill,
                  width: form.password.length >= 10 ? "100%" : form.password.length >= 6 ? "60%" : "30%",
                  backgroundColor: form.password.length >= 10 ? "#43a047" : form.password.length >= 6 ? "#fb8c00" : "#e53935",
                }} />
                <span style={styles.strengthText}>
                  {form.password.length >= 10 ? "Fuerte" : form.password.length >= 6 ? "Media" : "Débil"}
                </span>
              </div>
            )}
          </div>

          {/* Remember & Forgot */}
          <div style={styles.row}>
            <label style={styles.checkLabel}>
              <input
                type="checkbox"
                checked={remember}
                onChange={() => setRemember(!remember)}
                style={{ marginRight: 6 }}
              />
              Recordarme
            </label>
            <a href="#" style={styles.link}>¿Olvidaste tu contraseña?</a>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={!isFormValid}
            style={{
              ...styles.button,
              backgroundColor: isFormValid ? "#111" : "#e0e0e0",
              color: isFormValid ? "#fff" : "#999",
              cursor: isFormValid ? "pointer" : "not-allowed",
            }}
          >
            INICIAR SESIÓN
          </button>

          <div style={styles.divider}>o</div>

          <p style={styles.registerText}>
            ¿No tienes cuenta?{" "}
            <a href="#" style={styles.link}>Regístrate</a>
          </p>
        </form>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f5f5f5",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: "40px 48px",
    width: "100%",
    maxWidth: 480,
    boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
  },
  title: {
    textAlign: "center",
    fontSize: 24,
    fontWeight: 600,
    marginBottom: 28,
    color: "#222",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 20,
  },
  inputWrapper: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
  },
  label: {
    fontSize: 12,
    color: "#666",
    marginBottom: 2,
  },
  inputBox: {
    display: "flex",
    alignItems: "center",
    border: "2px solid #ccc",
    borderRadius: 4,
    padding: "8px 12px",
    gap: 8,
    backgroundColor: "#fff",
    transition: "border-color 0.2s",
  },
  icon: { fontSize: 16 },
  input: {
    flex: 1,
    border: "none",
    outline: "none",
    fontSize: 14,
    color: "#333",
    backgroundColor: "transparent",
  },
  eyeIcon: { cursor: "pointer", fontSize: 16 },
  valid: { color: "#43a047", fontWeight: "bold" },
  errorMsg: {
    color: "#e53935",
    fontSize: 12,
    marginTop: 2,
  },
  strengthBar: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    marginTop: 4,
  },
  strengthFill: {
    height: 4,
    borderRadius: 4,
    transition: "width 0.3s, background-color 0.3s",
  },
  strengthText: {
    fontSize: 11,
    color: "#888",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: 13,
  },
  checkLabel: {
    display: "flex",
    alignItems: "center",
    color: "#444",
    cursor: "pointer",
  },
  link: {
    color: "#1565c0",
    textDecoration: "none",
    fontSize: 13,
  },
  button: {
    border: "none",
    borderRadius: 4,
    padding: "12px",
    fontSize: 14,
    fontWeight: 600,
    letterSpacing: 1,
    transition: "background 0.2s, color 0.2s",
  },
  divider: {
    textAlign: "center",
    color: "#aaa",
    fontSize: 13,
  },
  registerText: {
    textAlign: "center",
    fontSize: 13,
    color: "#444",
  },
};