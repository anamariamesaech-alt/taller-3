import { useState, useEffect, useRef } from "react";

// ─── 0. useOnlineStatus ───────────────────────────────
function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  useEffect(() => {
    const handleOnline  = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener("online",  handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online",  handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);
  return isOnline;
}

// ─── 1. useCounter ───────────────────────────────────
function useCounter(initial = 0, min = 0, max = 10) {
  const [count, setCount] = useState(initial);
  const increment = () => setCount((c) => Math.min(c + 1, max));
  const decrement = () => setCount((c) => Math.max(c - 1, min));
  const reset = () => setCount(initial);
  return { count, increment, decrement, reset, isMax: count === max, isMin: count === min };
}

// ─── 2. useToggle ────────────────────────────────────
function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
  return { value, toggle: () => setValue((v) => !v) };
}

// ─── 3. useTimer ─────────────────────────────────────
function useTimer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (running) {
      ref.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    } else {
      clearInterval(ref.current);
    }
    return () => clearInterval(ref.current);
  }, [running]);

  const fmt = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  return {
    seconds, running, fmt,
    start: () => setRunning(true),
    stop:  () => setRunning(false),
    reset: () => { setRunning(false); setSeconds(0); },
  };
}

// ─── 4. useInputValidator ────────────────────────────
function useInputValidator() {
  const [value, setValue] = useState("");
  const [touched, setTouched] = useState(false);

  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const isValid = value.trim().length > 0 && isEmail;
  const error   = !value.trim() ? "Campo requerido" : !isEmail ? "Email inválido" : null;

  return {
    value, touched, isValid, error,
    onChange: (e) => { setValue(e.target.value); setTouched(true); },
    reset:    () => { setValue(""); setTouched(false); },
  };
}

// ─── 5. useColorMode ─────────────────────────────────
function useColorMode() {
  const modes = [
    { name: "Claro",  icon: "☀️", bg: "#fffbf0", text: "#1a1a2e", accent: "#f59e0b" },
    { name: "Oscuro", icon: "🌙", bg: "#1a1a2e", text: "#f8f9fa", accent: "#6366f1" },
    { name: "Sepia",  icon: "📜", bg: "#f4e9d8", text: "#5c3d1e", accent: "#b5651d" },
  ];
  const [index, setIndex] = useState(0);
  return { ...modes[index], next: () => setIndex((i) => (i + 1) % modes.length) };
}

// ─── 6. useRandom ────────────────────────────────────
function useRandom() {
  const EMOJIS = ["🎉","🔥","⭐","🎯","🍀","💎","🚀","🌈","🦄","🎸"];
  const [state, setState] = useState({ number: null, color: "#cccccc", emoji: "🎲" });
  const roll = () => setState({
    number: Math.floor(Math.random() * 100) + 1,
    color:  `hsl(${Math.floor(Math.random() * 360)}, 70%, 55%)`,
    emoji:  EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
  });
  return { ...state, roll };
}

// ─── 7. useTypingEffect ──────────────────────────────
function useTypingEffect(texts = [], speed = 90) {
  const [displayed, setDisplayed] = useState("");
  const [textIdx,   setTextIdx]   = useState(0);
  const [charIdx,   setCharIdx]   = useState(0);
  const [deleting,  setDeleting]  = useState(false);

  useEffect(() => {
    const current = texts[textIdx] || "";
    const timeout = setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setDisplayed(current.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      } else if (!deleting && charIdx === current.length) {
        setTimeout(() => setDeleting(true), 1200);
      } else if (deleting && charIdx > 0) {
        setDisplayed(current.slice(0, charIdx - 1));
        setCharIdx((c) => c - 1);
      } else {
        setDeleting(false);
        setTextIdx((i) => (i + 1) % texts.length);
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, textIdx, texts, speed]);

  return { displayed, isTyping: !deleting };
}

// ─── 8. useStepWizard ────────────────────────────────
function useStepWizard(total = 4) {
  const [step, setStep] = useState(1);
  return {
    step, total,
    isFirst:  step === 1,
    isLast:   step === total,
    progress: Math.round(((step - 1) / (total - 1)) * 100),
    next:  () => setStep((s) => Math.min(s + 1, total)),
    prev:  () => setStep((s) => Math.max(s - 1, 1)),
    reset: () => setStep(1),
  };
}

// ─── Componente HookCard ─────────────────────────────
function HookCard({ title, description, dotColor, statusLabel, children }) {
  return (
    <div style={{
      background: "#fff", borderRadius: 16, padding: "20px",
      boxShadow: "0 2px 16px rgba(0,0,0,0.08)",
      display: "flex", flexDirection: "column", gap: 10,
      border: "1px solid #f0f0f0",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{
          background: "#1a1a2e", color: "#fff", fontSize: 10,
          padding: "2px 8px", borderRadius: 20, fontWeight: 700, letterSpacing: 1,
        }}>
          hook
        </span>
        <strong style={{ fontSize: 15, color: "#1a1a2e" }}>{title}</strong>
      </div>
      <p style={{ margin: 0, fontSize: 12, color: "#999", lineHeight: 1.5 }}>{description}</p>
      <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
        <span style={{
          width: 10, height: 10, borderRadius: "50%",
          background: dotColor, flexShrink: 0,
          boxShadow: `0 0 6px ${dotColor}`,
        }} />
        <span style={{ fontWeight: 700, fontSize: 13, color: dotColor }}>{statusLabel}</span>
      </div>
      <div style={{ marginTop: 4 }}>{children}</div>
    </div>
  );
}

// ─── Btn helper ──────────────────────────────────────
function Btn({ children, onClick, color = "#1a1a2e", disabled = false, full = false }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        background: disabled ? "#ccc" : color,
        color: "#fff", border: "none", borderRadius: 8,
        padding: "8px 14px", cursor: disabled ? "not-allowed" : "pointer",
        fontWeight: 700, fontSize: 13, width: full ? "100%" : "auto",
        transition: "background 0.2s",
      }}
    >
      {children}
    </button>
  );
}

// ─── ProgressBar helper ──────────────────────────────
function ProgressBar({ percent, color = "#22c55e" }) {
  return (
    <div style={{ background: "#f0f0f0", borderRadius: 99, height: 8, overflow: "hidden" }}>
      <div style={{
        width: `${percent}%`, height: "100%", background: color,
        borderRadius: 99, transition: "width 0.3s",
      }} />
    </div>
  );
}

// ─── OFFERS PRINCIPAL ────────────────────────────────
export function Offers() {
  const isOnline  = useOnlineStatus();
  const counter   = useCounter(0, 0, 10);
  const lamp      = useToggle(false);
  const timer     = useTimer();
  const email     = useInputValidator();
  const colorMode = useColorMode();
  const random    = useRandom();
  const typing    = useTypingEffect(["Pasteles frescos 🎂", "Cupcakes únicos 🧁", "Postres de autor 🍮", "Dulce Delicia ✨"]);
  const wizard    = useStepWizard(4);

  const STEPS = ["📦 Producto", "🏠 Dirección", "💳 Pago", "✅ Listo"];

  return (
    <div style={{
      fontFamily: "'Segoe UI', sans-serif",
      maxWidth: 1100, margin: "0 auto", padding: "32px 20px",
      background: "#f8f9fa", minHeight: "100vh",
    }}>
      <h2 style={{ fontSize: 26, fontWeight: 900, color: "#1a1a2e", margin: "0 0 6px" }}>
        ⚙️ Hooks Interactivos
      </h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: 20,
      }}>

        {/* ── 0. ONLINE STATUS ── */}
        <HookCard
          title="useOnlineStatus"
          description="Detecta si el usuario tiene conexión a internet en tiempo real."
          dotColor={isOnline ? "#22c55e" : "#ef4444"}
          statusLabel={isOnline ? "En línea" : "Desconectado"}
        >
          <div style={{ textAlign: "center", padding: "14px 0" }}>
            <span style={{ fontSize: 52 }}>{isOnline ? "✅" : "❌"}</span>
            <p style={{ margin: "10px 0 0", fontSize: 15, fontWeight: 700, color: isOnline ? "#22c55e" : "#ef4444" }}>
              {isOnline ? "✅ En línea" : "❌ Desconectado"}
            </p>
            <p style={{ margin: "4px 0 0", fontSize: 12, color: "#aaa" }}>
              {isOnline ? "Tu conexión está activa" : "Sin acceso a internet"}
            </p>
          </div>
        </HookCard>

        {/* ── 1. COUNTER ── */}
        <HookCard
          title="useCounter"
          description="Contador con límite mínimo y máximo, incluye barra de progreso."
          dotColor={counter.isMax ? "#ef4444" : counter.isMin ? "#aaa" : "#22c55e"}
          statusLabel={counter.isMax ? "Máximo (10)" : counter.isMin ? "En cero" : `Valor: ${counter.count}`}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, marginBottom: 8 }}>
            <Btn onClick={counter.decrement} disabled={counter.isMin} color="#ef4444">−</Btn>
            <span style={{ fontSize: 40, fontWeight: 900, color: "#1a1a2e", minWidth: 50, textAlign: "center" }}>
              {counter.count}
            </span>
            <Btn onClick={counter.increment} disabled={counter.isMax} color="#22c55e">+</Btn>
          </div>
          <ProgressBar percent={(counter.count / 10) * 100} color={counter.isMax ? "#ef4444" : "#22c55e"} />
          <button
            onClick={counter.reset}
            style={{ marginTop: 8, background: "none", border: "none", color: "#999", cursor: "pointer", fontSize: 12 }}
          >
            ↺ Reset
          </button>
        </HookCard>

        {/* ── 2. TOGGLE ── */}
        <HookCard
          title="useToggle"
          description="Interruptor on/off para activar o desactivar cualquier estado."
          dotColor={lamp.value ? "#f59e0b" : "#aaa"}
          statusLabel={lamp.value ? "Encendido 💡" : "Apagado"}
        >
          <div style={{
            textAlign: "center", fontSize: 56, margin: "8px 0",
            filter: lamp.value ? "drop-shadow(0 0 12px #f59e0b)" : "none",
            transition: "filter 0.3s",
          }}>
            {lamp.value ? "💡" : "🌑"}
          </div>
          <Btn onClick={lamp.toggle} color={lamp.value ? "#f59e0b" : "#1a1a2e"} full>
            {lamp.value ? "Apagar" : "Encender"}
          </Btn>
        </HookCard>

        {/* ── 3. TIMER ── */}
        <HookCard
          title="useTimer"
          description="Cronómetro con inicio, pausa y reinicio en tiempo real."
          dotColor={timer.running ? "#22c55e" : timer.seconds > 0 ? "#f59e0b" : "#aaa"}
          statusLabel={timer.running ? "Corriendo ▶" : timer.seconds > 0 ? "Pausado" : "Detenido"}
        >
          <div style={{
            fontSize: 44, fontWeight: 900, textAlign: "center", color: "#1a1a2e",
            letterSpacing: 3, fontVariantNumeric: "tabular-nums", margin: "4px 0 12px",
          }}>
            {timer.fmt}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {!timer.running
              ? <Btn onClick={timer.start} color="#22c55e" full>▶ Iniciar</Btn>
              : <Btn onClick={timer.stop}  color="#f59e0b" full>⏸ Pausar</Btn>
            }
            <Btn onClick={timer.reset} color="#ef4444">⏹</Btn>
          </div>
        </HookCard>

        {/* ── 4. INPUT VALIDATOR ── */}
        <HookCard
          title="useInputValidator"
          description="Valida un campo de email en tiempo real con mensajes de error."
          dotColor={!email.touched ? "#aaa" : email.isValid ? "#22c55e" : "#ef4444"}
          statusLabel={!email.touched ? "Sin validar" : email.isValid ? "Email válido ✓" : "Email inválido ✗"}
        >
          <input
            value={email.value}
            onChange={email.onChange}
            placeholder="tucorreo@ejemplo.com"
            style={{
              width: "100%", boxSizing: "border-box",
              border: `2px solid ${!email.touched ? "#ddd" : email.isValid ? "#22c55e" : "#ef4444"}`,
              borderRadius: 8, padding: "8px 12px", fontSize: 13, outline: "none",
              transition: "border-color 0.2s",
            }}
          />
          {email.touched && email.error && (
            <p style={{ margin: "4px 0 0", fontSize: 12, color: "#ef4444" }}>⚠ {email.error}</p>
          )}
          {email.touched && email.isValid && (
            <p style={{ margin: "4px 0 0", fontSize: 12, color: "#22c55e", fontWeight: 600 }}>✓ ¡Correo válido!</p>
          )}
          <button
            onClick={email.reset}
            style={{ marginTop: 6, background: "none", border: "none", color: "#999", cursor: "pointer", fontSize: 12 }}
          >
            ↺ Limpiar
          </button>
        </HookCard>

        {/* ── 5. COLOR MODE ── */}
        <HookCard
          title="useColorMode"
          description="Alterna entre modo claro, oscuro y sepia con un solo clic."
          dotColor={colorMode.accent}
          statusLabel={`${colorMode.icon} Modo ${colorMode.name}`}
        >
          <div style={{
            background: colorMode.bg, color: colorMode.text,
            borderRadius: 10, padding: "16px", textAlign: "center",
            border: `2px solid ${colorMode.accent}`,
            transition: "all 0.3s", marginBottom: 8,
          }}>
            <div style={{ fontSize: 32 }}>{colorMode.icon}</div>
            <strong style={{ fontSize: 15 }}>Modo {colorMode.name}</strong>
          </div>
          <Btn onClick={colorMode.next} color={colorMode.accent} full>
            Cambiar modo →
          </Btn>
        </HookCard>

        {/* ── 6. RANDOM ── */}
        <HookCard
          title="useRandom"
          description="Genera un número, color y emoji completamente aleatorios."
          dotColor={random.color}
          statusLabel={random.number ? `Número: ${random.number}` : "Presiona para generar"}
        >
          <div style={{ textAlign: "center", marginBottom: 8 }}>
            <div style={{ fontSize: 48 }}>{random.emoji}</div>
            {random.number && (
              <span style={{ fontSize: 38, fontWeight: 900, color: random.color, transition: "color 0.3s" }}>
                {random.number}
              </span>
            )}
            <div style={{ height: 14, borderRadius: 8, background: random.color, marginTop: 10, transition: "background 0.4s" }} />
          </div>
          <Btn onClick={random.roll} color="#6366f1" full>🎲 Generar aleatorio</Btn>
        </HookCard>

        {/* ── 7. TYPING EFFECT ── */}
        <HookCard
          title="useTypingEffect"
          description="Simula escritura automática con cursor parpadeante, rota entre frases."
          dotColor="#6366f1"
          statusLabel={typing.isTyping ? "Escribiendo..." : "Borrando..."}
        >
          <div style={{
            background: "#f0f0f4", borderRadius: 10,
            padding: "18px 14px", fontSize: 16, fontWeight: 700,
            color: "#1a1a2e", minHeight: 58,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <span>{typing.displayed}</span>
            <span style={{ borderRight: "2px solid #6366f1", marginLeft: 2, height: "1.2em" }} />
          </div>
          <p style={{ margin: "8px 0 0", fontSize: 11, color: "#bbb", textAlign: "center" }}>
            Rota automáticamente entre 4 frases
          </p>
        </HookCard>

        {/* ── 8. STEP WIZARD ── */}
        <HookCard
          title="useStepWizard"
          description="Asistente de pasos para guiar al usuario en un proceso."
          dotColor={wizard.isLast ? "#22c55e" : "#3b82f6"}
          statusLabel={wizard.isLast ? "¡Completado! 🎉" : `Paso ${wizard.step} de ${wizard.total}`}
        >
          <ProgressBar percent={wizard.progress} color={wizard.isLast ? "#22c55e" : "#3b82f6"} />
          <div style={{ display: "flex", justifyContent: "center", gap: 8, margin: "12px 0 4px" }}>
            {STEPS.map((label, i) => (
              <div
                key={i}
                title={label}
                style={{
                  width: 30, height: 30, borderRadius: "50%",
                  background: i + 1 < wizard.step ? "#22c55e" : i + 1 === wizard.step ? "#3b82f6" : "#e5e7eb",
                  color: i + 1 <= wizard.step ? "#fff" : "#aaa",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontWeight: 700, fontSize: 12, cursor: "pointer", transition: "all 0.2s",
                }}
              >
                {i + 1 < wizard.step ? "✓" : i + 1}
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", fontSize: 13, fontWeight: 600, color: "#555", margin: "0 0 10px" }}>
            {STEPS[wizard.step - 1]}
          </p>
          <div style={{ display: "flex", gap: 8 }}>
            <Btn onClick={wizard.prev} color="#aaa" disabled={wizard.isFirst} full>← Atrás</Btn>
            {!wizard.isLast
              ? <Btn onClick={wizard.next}  color="#3b82f6" full>Siguiente →</Btn>
              : <Btn onClick={wizard.reset} color="#22c55e" full>↺ Reiniciar</Btn>
            }
          </div>
        </HookCard>

      </div>
    </div>
  );
}

export default Offers;