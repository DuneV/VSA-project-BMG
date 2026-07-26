// ============================================================
// app.jsx — Todos los componentes en un solo archivo.
// Se cargan vía Babel standalone directamente en el navegador,
// sin necesidad de build step. Por eso conviene tener un único
// archivo: menos peticiones de red que puedan fallar por rutas.
// ============================================================

// ---------- Sunflower: un girasol SVG reutilizable ----------
function Sunflower({ size = 70, bloomDur, bloomDelay }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      className="sunflower-bloom"
      style={bloomDur ? { animationDuration: bloomDur, animationDelay: bloomDelay } : undefined}
    >
      <ellipse cx="50" cy="15" rx="10" ry="16" fill="#F7C948" />
      <ellipse cx="50" cy="85" rx="10" ry="16" fill="#F7C948" />
      <ellipse cx="15" cy="50" rx="16" ry="10" fill="#F7C948" />
      <ellipse cx="85" cy="50" rx="16" ry="10" fill="#F7C948" />
      <ellipse cx="25" cy="25" rx="10" ry="16" fill="#F7C948" transform="rotate(45 25 25)" />
      <ellipse cx="75" cy="25" rx="10" ry="16" fill="#F7C948" transform="rotate(-45 75 25)" />
      <ellipse cx="25" cy="75" rx="10" ry="16" fill="#F7C948" transform="rotate(-45 25 75)" />
      <ellipse cx="75" cy="75" rx="10" ry="16" fill="#F7C948" transform="rotate(45 75 75)" />
      <circle cx="50" cy="50" r="20" fill="#6B4A1F" />
    </svg>
  );
}

// ---------- SunflowerField: campo de girasoles de fondo ----------
const SUNFLOWER_LAYOUT = [
  { top: '5%',  left: '8%',  size: 75, swayDur: '4.5s', swayDelay: '0s',   bloomDur: '3.8s', bloomDelay: '0.2s', driftDur: '5.5s', driftDelay: '0s' },
  { top: '15%', left: '80%', size: 60, swayDur: '5.2s', swayDelay: '0.6s', bloomDur: '4.2s', bloomDelay: '1s',   driftDur: '6.2s', driftDelay: '0.4s' },
  { top: '68%', left: '5%',  size: 85, swayDur: '4.1s', swayDelay: '0.3s', bloomDur: '3.5s', bloomDelay: '0.5s', driftDur: '5.8s', driftDelay: '1.2s' },
  { top: '80%', left: '86%', size: 65, swayDur: '5.6s', swayDelay: '1s',   bloomDur: '4.5s', bloomDelay: '0.3s', driftDur: '6.6s', driftDelay: '0.8s' },
  { top: '38%', left: '2%',  size: 50, swayDur: '4.8s', swayDelay: '1.4s', bloomDur: '3.2s', bloomDelay: '0.8s', driftDur: '5.2s', driftDelay: '1.6s' },
  { top: '55%', left: '91%', size: 58, swayDur: '5.4s', swayDelay: '0.7s', bloomDur: '4s',   bloomDelay: '0.6s', driftDur: '6s',   driftDelay: '0.2s' },
  { top: '8%',  left: '45%', size: 48, swayDur: '4.3s', swayDelay: '1.1s', bloomDur: '3.6s', bloomDelay: '1.3s', driftDur: '5.4s', driftDelay: '0.9s' },
  { top: '86%', left: '46%', size: 63, swayDur: '5.1s', swayDelay: '0.4s', bloomDur: '4.3s', bloomDelay: '0.1s', driftDur: '6.3s', driftDelay: '1.4s' },
  { top: '28%', left: '62%', size: 42, swayDur: '4.6s', swayDelay: '1.6s', bloomDur: '3.9s', bloomDelay: '0.9s', driftDur: '5.7s', driftDelay: '0.5s' },
  { top: '62%', left: '30%', size: 52, swayDur: '5.3s', swayDelay: '0.9s', bloomDur: '4.1s', bloomDelay: '1.2s', driftDur: '6.1s', driftDelay: '1s' },
  { top: '22%', left: '20%', size: 44, swayDur: '4.9s', swayDelay: '0.2s', bloomDur: '3.4s', bloomDelay: '0.4s', driftDur: '5.9s', driftDelay: '0.3s' },
  { top: '45%', left: '75%', size: 46, swayDur: '5.5s', swayDelay: '1.3s', bloomDur: '4.4s', bloomDelay: '0.7s', driftDur: '6.4s', driftDelay: '1.1s' },
];

function SunflowerField() {
  return (
    <div className="sunflower-field">
      {SUNFLOWER_LAYOUT.map((p, i) => (
        <div
          key={i}
          className="sunflower-drift"
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            animationDuration: p.driftDur,
            animationDelay: p.driftDelay,
          }}
        >
          <div
            className="sunflower-sway"
            style={{ width: '100%', height: '100%', animationDuration: p.swayDur, animationDelay: p.swayDelay }}
          >
            <Sunflower size={p.size} bloomDur={p.bloomDur} bloomDelay={p.bloomDelay} />
          </div>
        </div>
      ))}
    </div>
  );
}

// ---------- FloatingHearts: corazones flotantes de fondo ----------
const HEART_LAYOUT = [
  { left: '4%',  size: 16, dur: '9s',   delay: '0s',  drift: '30px' },
  { left: '18%', size: 22, dur: '11s',  delay: '2s',  drift: '-20px' },
  { left: '30%', size: 14, dur: '8s',   delay: '4s',  drift: '15px' },
  { left: '46%', size: 20, dur: '10s',  delay: '1s',  drift: '-25px' },
  { left: '60%', size: 16, dur: '12s',  delay: '3s',  drift: '20px' },
  { left: '74%', size: 24, dur: '9.5s', delay: '5s',  drift: '-15px' },
  { left: '88%', size: 18, dur: '10.5s',delay: '1.5s',drift: '10px' },
  { left: '95%', size: 14, dur: '8.5s', delay: '3.5s',drift: '-30px' },
];

function FloatingHearts() {
  return (
    <div className="hearts-layer">
      {HEART_LAYOUT.map((h, i) => (
        <span
          key={i}
          className="heart"
          style={{ left: h.left, fontSize: h.size, animationDuration: h.dur, animationDelay: h.delay, '--drift': h.drift }}
        >
          💛
        </span>
      ))}
    </div>
  );
}

// ---------- LoveButton: botón principal "Dame una oportunidad" ----------
function LoveButton({ onClick, children }) {
  return (
    <button type="button" className="romantic-btn btn-yes" onClick={onClick}>
      {children}
    </button>
  );
}

// ---------- RunawayButton: botón "No dar oportunidad" que se escapa ----------
function RunawayButton({ onGiveUp }) {
  const maxDodges = 6;
  const [dodges, setDodges] = React.useState(0);
  const [pos, setPos] = React.useState({ x: 0, y: 0 });
  const [caught, setCaught] = React.useState(false);

  function dodge() {
    if (dodges >= maxDodges || caught) return;
    const rangeX = 90;
    const rangeY = 40;
    const x = (Math.random() - 0.5) * 2 * rangeX;
    const y = (Math.random() - 0.5) * 2 * rangeY;
    setPos({ x, y });
    setDodges((d) => d + 1);
  }

  function handleClick() {
    if (dodges < maxDodges) {
      dodge();
      return;
    }
    setCaught(true);
    if (onGiveUp) onGiveUp();
  }

  return (
    <button
      type="button"
      className="romantic-btn btn-no"
      onMouseEnter={dodge}
      onTouchStart={dodge}
      onClick={handleClick}
      style={{
        transform: caught ? 'none' : `translate(${pos.x}px, ${pos.y}px)`,
        transition: 'transform 0.35s cubic-bezier(.34,1.56,.64,1)',
      }}
    >
      {caught ? 'Está bien, tú ganas 🌻' : 'No dar oportunidad'}
    </button>
  );
}

// ---------- Pasos del flujo ----------
function AskStep({ onGiveChance }) {
  return (
    <React.Fragment>
      <h1 className="title">¿Me das una oportunidad?</h1>
      <p className="subtitle">Solo tú decides 🌻</p>
      <div className="buttons-row">
        <LoveButton onClick={onGiveChance}>Dame una oportunidad</LoveButton>
        <RunawayButton />
      </div>
    </React.Fragment>
  );
}

function ConvinceStep({ onConfirm, onBack }) {
  return (
    <div className="confirm-box">
      <h1 className="title">Espera un momento...</h1>
      <p className="confirm-phrase">¿Estás segura? Te amo, eres la mujer de mi vida.</p>
      <LoveButton onClick={onConfirm}>Sí, te doy una oportunidad</LoveButton>
      <br />
      <button type="button" className="link-btn" onClick={onBack}>
        Necesito pensarlo un poco más
      </button>
    </div>
  );
}

function YesStep() {
  return (
    <div className="final-message">
      🌻 Gracias por darme una oportunidad. <br />
      Prometo cuidar esto con todo mi corazón. 🌻
    </div>
  );
}

// ---------- App: orquesta los tres pasos ----------
function App() {
  const [step, setStep] = React.useState('ask');

  return (
    <div className="app-shell">
      <SunflowerField />
      <FloatingHearts />

      <div className="card">
        <Sunflower size={90} bloomDur="3.5s" bloomDelay="0s" />

        {step === 'ask' && <AskStep onGiveChance={() => setStep('convince')} />}
        {step === 'convince' && (
          <ConvinceStep onConfirm={() => setStep('yes')} onBack={() => setStep('ask')} />
        )}
        {step === 'yes' && <YesStep />}
      </div>

      <footer className="credits">Hecho con cariño 🌻</footer>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);