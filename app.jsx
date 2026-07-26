// ============================================================
// app.jsx — Todos los componentes en un solo archivo.
// Se carga vía Babel standalone directamente en el navegador,
// sin necesidad de build step.
// ============================================================

// ------------------------------------------------------------
//   EDITA AQUÍ todos los textos de la página.
//     Cambiar cualquier mensaje solo requiere tocar este bloque,
//     no hace falta buscar en el resto del código.
// ------------------------------------------------------------
const MESSAGES = {
  title: '¿Me das una oportunidad?',
  subtitle: 'Solo tú decides 🌻',

  yesButtonInitial: 'Dame una oportunidad',
  noButtonInitial: 'No dar oportunidad',

  // Frases que va mostrando el botón "No" cada vez que se le escapa
  // al cursor. Se van repitiendo en ciclo, cada vez más insistentes.
  noDodgeMessages: [
    'No dar oportunidad',
    '¿Segura que no? Solo te pido un momento de tu vida para vivirla toda...',
    'Espera, no te vayas... Tenemos una sola vida, y quiero vivirla contigo.',
    'Vamos, piénsalo bien, se mi apoyo incondicional y te lo agradeceré toda la vida.',
    'No me hagas esto, no me dejes solo, te necesito a mi lado.',
    'Dame una oportunidad, va a valer la pena no por 5 minutos ni por unos meses, por toda la vida. Te lo prometo.',
  ],
  gameTitle: 'Antes de empezar...',
  gameSubtitle: 'Atrapa girasoles y corazones, ¡evita las empanadas!',
  gameScoreLabel: 'atrapados',
  gameGoal: 10,
  gameSkipButton: 'Prefiero pasar directo',
  gameFailMessage: '¡Cuidado, esa era una empanada! Empezamos de nuevo!',
  convinceTitle: 'Espera un momento...',
  convincePhrase: 'Te amo, eres la mujer de mi vida.',
  convinceConfirmButton: 'Sí, te doy una oportunidad',
  convinceBackButton: 'Necesito pensarlo un poco más',
  qualitiesTitle: 'Por eso te admiro tanto:',
  qualities: [
    'Tu sonrisa que ilumina hasta mi peor día',
    'Lo fuerte y decidida que eres',
    'Tu manera de cuidar a quienes amas',
    'Tu inteligencia y esa forma tan tuya de ver el mundo',
  ],
  finalMessage: 'Cada instante que paso a tu lado es un regalo, apoyame, quiereme, cuidame, y yo te amaré con todo mi corazón, y te haré feliz todos los días de nuestra vida juntos, intentando enam',

  footer: 'Hecho con cariño por Daniel. 💛',
  flashcardsTitle: 'Antes de preguntarte...',
  flashcardsSubtitle: 'Algunas razones por las que vales la pena 🌻',
  flashcardsPrevButton: 'Anterior',
  flashcardsNextButton: 'Siguiente',
  flashcardsDoneButton: 'Ya lo sé, sigamos',
  flashcards: [
    'Eres la persona que me enseño a vivir y solo me queda agradecer.',
    'Eres la que me enseño que no importa que tan mal esten las cosas siempre existira una persona rubia, con el pelo largo y mucha actitud que te puede salvar el día.',
    'Eres la que me enseño a ser mejor persona, a amar y entender que lo amado tambien hace que nos sintamos felices.',
    'Tu alegria que ilumina hasta mi peor día, los cuartos oscuros que le das vida y todo lo que tienes.',
    'Tu alma que entiende que todo lo que vivimos fue por ser humanos y que este hombre se merece una segunda parte de enamorarte.',
  ],
  // Track de Spotify que se muestra al final de la tarjeta.
  // Para cambiar la canción, reemplaza spotifyTrackId por el ID
  // que aparece en la URL de Spotify: open.spotify.com/track/ESTE_ID
  spotifyLabel: 'Nuestra canción',
  spotifyTrackId: '6GUx2EFDWF0esRsPUqwD4x', // "Solamente Tú" — Pablo Alborán
};
function QualitiesList() {
  return (
    <div className="qualities-box">
      <p className="qualities-title">{MESSAGES.qualitiesTitle}</p>
      <ul className="qualities-list">
        {MESSAGES.qualities.map((q, i) => (
          <li key={i} className="qualities-item">
            <span className="qualities-icon">🌻</span>
            {q}
          </li>
        ))}
      </ul>
    </div>
  );
}
function FlashcardsStep({ onComplete }) {
  const cards = MESSAGES.flashcards;
  const [index, setIndex] = React.useState(0);
  const isLast = index === cards.length - 1;

  function next() {
    if (isLast) {
      onComplete();
    } else {
      setIndex((i) => i + 1);
    }
  }

  function prev() {
    setIndex((i) => Math.max(i - 1, 0));
  }

  return (
    <div className="flashcards-step">
      <h1 className="title">{MESSAGES.flashcardsTitle}</h1>
      <p className="subtitle">{MESSAGES.flashcardsSubtitle}</p>

      <div className="flashcard" key={index}>
        <p className="flashcard-text">{cards[index]}</p>
      </div>

      <div className="flashcard-progress">
        {index + 1} / {cards.length}
      </div>

      <div className="flashcard-nav">
        <button
          type="button"
          className="link-btn"
          onClick={prev}
          disabled={index === 0}
        >
          {MESSAGES.flashcardsPrevButton}
        </button>
        <LoveButton onClick={next}>
          {isLast ? MESSAGES.flashcardsDoneButton : MESSAGES.flashcardsNextButton}
        </LoveButton>
      </div>
    </div>
  );
}
function GameStep({ onComplete }) {
  const [items, setItems] = React.useState([]);
  const [score, setScore] = React.useState(0);
  const [failFlash, setFailFlash] = React.useState(false);
  const nextId = React.useRef(0);
  const goal = MESSAGES.gameGoal;

  React.useEffect(() => {
    if (score >= goal) {
      const t = setTimeout(onComplete, 900);
      return () => clearTimeout(t);
    }
  }, [score, goal, onComplete]);

  React.useEffect(() => {
    if (score >= goal) return;
    const interval = setInterval(() => {
      setItems((prev) => {
        if (prev.length >= 15) return prev;
        const id = nextId.current++;
        const roll = Math.random();
        const emoji = roll < 0.35 ? '🥟' : roll < 0.65 ? '🌻' : '💛';
        const isTrap = emoji === '🥟';
        const left = 5 + Math.random() * 85;
        const duration = 1.8 + Math.random() * 1.4;
        return [...prev, { id, emoji, isTrap, left, duration }];
      });
    }, 420);
    return () => clearInterval(interval);
  }, [score, goal]);

  function catchItem(id, isTrap) {
    setItems((prev) => prev.filter((it) => it.id !== id));

    if (isTrap) {
      setScore(0);
      setFailFlash(true);
      setTimeout(() => setFailFlash(false), 900);
    } else {
      setScore((s) => Math.min(s + 1, goal));
    }
  }

  // 👇 Ahora, si un girasol/corazón llega al fondo sin ser atrapado,
  // resta un punto (nunca por debajo de 0). Las empanadas que se
  // "escapan" no penalizan ni suman: simplemente desaparecen.
  function handleMiss(item) {
    setItems((prev) => prev.filter((it) => it.id !== item.id));
    if (!item.isTrap) {
      setScore((s) => Math.max(s - 1, 0));
    }
  }

  function handleTouch(e, item) {
    e.preventDefault();
    catchItem(item.id, item.isTrap);
  }

  return (
    <div className="game-step">
      <h1 className="title">{MESSAGES.gameTitle}</h1>
      <p className="subtitle">{MESSAGES.gameSubtitle}</p>

      <div className="game-score">
        {Math.min(score, goal)}/{goal} {MESSAGES.gameScoreLabel}
      </div>

      {failFlash && <p className="game-fail-msg">{MESSAGES.gameFailMessage}</p>}

      <div className={`game-area ${failFlash ? 'game-area-fail' : ''}`}>
        {items.map((it) => (
          <span
            key={it.id}
            className={`falling-item ${it.isTrap ? 'falling-item-trap' : ''}`}
            style={{ left: `${it.left}%`, animationDuration: `${it.duration}s` }}
            onClick={() => catchItem(it.id, it.isTrap)}
            onTouchStart={(e) => handleTouch(e, it)}
            onAnimationEnd={() => handleMiss(it)}
          >
            {it.isTrap ? <Empanada size={30} /> : it.emoji}
          </span>
        ))}
      </div>

      <button type="button" className="link-btn" onClick={onComplete}>
        {MESSAGES.gameSkipButton}
      </button>
    </div>
  );
}
// ------------------------------------------------------------
// Sunflower: girasol en SVG, con dos anillos de pétalos y
// degradado para que se vea más realista y bonito.
// ------------------------------------------------------------
function Sunflower({ size = 70, bloomDur, bloomDelay }) {
  const uid = React.useId().replace(/:/g, '');
  const petalGradId = `petalGrad-${uid}`;
  const centerGradId = `centerGrad-${uid}`;
  const seedPatternId = `seedPattern-${uid}`;

  const outerPetals = Array.from({ length: 10 });
  const innerPetals = Array.from({ length: 10 });

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      className="sunflower-bloom"
      style={bloomDur ? { animationDuration: bloomDur, animationDelay: bloomDelay } : undefined}
    >
      <defs>
        <linearGradient id={petalGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE27A" />
          <stop offset="55%" stopColor="#F7C948" />
          <stop offset="100%" stopColor="#E0A824" />
        </linearGradient>
        <radialGradient id={centerGradId} cx="35%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#8A5B26" />
          <stop offset="60%" stopColor="#6B4A1F" />
          <stop offset="100%" stopColor="#4A3315" />
        </radialGradient>
        <pattern id={seedPatternId} width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.1" fill="rgba(0,0,0,0.25)" />
        </pattern>
      </defs>

      {/* Anillo exterior de pétalos, más largos */}
      <g>
        {outerPetals.map((_, i) => (
          <ellipse
            key={`outer-${i}`}
            cx="50"
            cy="12"
            rx="8.5"
            ry="17"
            fill={`url(#${petalGradId})`}
            transform={`rotate(${(360 / outerPetals.length) * i} 50 50)`}
          />
        ))}
      </g>

      {/* Anillo interior de pétalos, más cortos, intercalados */}
      <g>
        {innerPetals.map((_, i) => (
          <ellipse
            key={`inner-${i}`}
            cx="50"
            cy="20"
            rx="7"
            ry="12"
            fill={`url(#${petalGradId})`}
            opacity="0.95"
            transform={`rotate(${(360 / innerPetals.length) * i + 18} 50 50)`}
          />
        ))}
      </g>

      {/* Centro con textura de semillas */}
      <circle cx="50" cy="50" r="19" fill={`url(#${centerGradId})`} />
      <circle cx="50" cy="50" r="19" fill={`url(#${seedPatternId})`} />
      <circle cx="50" cy="50" r="19" fill="none" stroke="#3D2A10" strokeWidth="0.6" opacity="0.4" />
    </svg>
  );
}
function Empanada({ size = 30 }) {
  const uid = React.useId().replace(/:/g, '');
  const gradId = `empanadaGrad-${uid}`;

  return (
    <svg viewBox="0 0 100 60" width={size} height={size * 0.6} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F0C078" />
          <stop offset="100%" stopColor="#C67B33" />
        </linearGradient>
      </defs>
      <path d="M8,50 A42,42 0 0 1 92,50 Z" fill={`url(#${gradId})`} stroke="#8B5A2B" strokeWidth="3" />
      <g fill="none" stroke="#8B5A2B" strokeWidth="2.5">
        <path d="M13,50 q4,-7 8,0" />
        <path d="M27,50 q4,-7 8,0" />
        <path d="M41,50 q4,-7 8,0" />
        <path d="M55,50 q4,-7 8,0" />
        <path d="M69,50 q4,-7 8,0" />
        <path d="M83,50 q4,-7 8,0" />
      </g>
    </svg>
  );
}
// ------------------------------------------------------------
// SunflowerField: campo de girasoles de fondo.
// ------------------------------------------------------------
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

// ------------------------------------------------------------
// FloatingHearts: corazones flotantes de fondo.
// ------------------------------------------------------------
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

// ------------------------------------------------------------
// LoveButton: botón principal "Dame una oportunidad".
// ------------------------------------------------------------
function LoveButton({ onClick, children }) {
  return (
    <button type="button" className="romantic-btn btn-yes" onClick={onClick}>
      {children}
    </button>
  );
}

// ------------------------------------------------------------
// RunawayButton: botón "No dar oportunidad".
// Se escapa por TODA la pantalla (no solo unos pixeles) cada vez
// que el cursor se acerca, y nunca "se rinde": solo se vuelve más
// insistente, ciclando por MESSAGES.noDodgeMessages.
// ------------------------------------------------------------
const RUNAWAY_BTN_WIDTH = 260;
const RUNAWAY_BTN_HEIGHT = 56;

function RunawayButton() {
  const btnRef = React.useRef(null);
  const [pos, setPos] = React.useState(null); // null = posición normal en la fila
  const [msgIndex, setMsgIndex] = React.useState(0);

  function dodge() {
    // visualViewport ayuda en móviles (barra de direcciones que aparece/
    // desaparece), y clientWidth/clientHeight evita contar el scrollbar
    // como si fuera espacio disponible.
    const vw = window.visualViewport?.width ?? document.documentElement.clientWidth;
    const vh = window.visualViewport?.height ?? document.documentElement.clientHeight;

    const margin = 24;
    const w = RUNAWAY_BTN_WIDTH;
    const h = RUNAWAY_BTN_HEIGHT;

    const maxX = Math.max(margin, vw - w - margin);
    const maxY = Math.max(margin, vh - h - margin);

    const x = margin + Math.random() * (maxX - margin);
    const y = margin + Math.random() * (maxY - margin);

    setPos({ x, y });
    setMsgIndex((i) => (i + 1) % MESSAGES.noDodgeMessages.length);
  }

  const style = pos
    ? {
        position: 'fixed',
        left: pos.x,
        top: pos.y,
        width: RUNAWAY_BTN_WIDTH,
        zIndex: 50,
        transition: 'left 0.28s cubic-bezier(.34,1.56,.64,1), top 0.28s cubic-bezier(.34,1.56,.64,1)',
      }
    : { width: RUNAWAY_BTN_WIDTH, transition: 'transform 0.28s ease' };

  return (
    <button
      ref={btnRef}
      type="button"
      className="romantic-btn btn-no"
      onMouseEnter={dodge}
      onTouchStart={dodge}
      onClick={dodge}
      style={style}
    >
      {pos ? MESSAGES.noDodgeMessages[msgIndex] : MESSAGES.noButtonInitial}
    </button>
  );
}

// ------------------------------------------------------------
// SpotifyEmbed: reproductor incrustado de la canción elegida.
// ------------------------------------------------------------
function SpotifyEmbed() {
  return (
    <div className="spotify-embed">
      <p className="spotify-label">{MESSAGES.spotifyLabel}</p>
      <iframe
        title="Spotify player"
        style={{ borderRadius: '14px' }}
        src={`https://open.spotify.com/embed/track/${MESSAGES.spotifyTrackId}?utm_source=generator&theme=0`}
        width="100%"
        height="152"
        frameBorder="0"
        allowFullScreen=""
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
      ></iframe>
    </div>
  );
}

// ------------------------------------------------------------
// Pasos del flujo: preguntar -> convencer -> confirmar
// ------------------------------------------------------------
function AskStep({ onGiveChance }) {
  return (
    <React.Fragment>
      <h1 className="title">{MESSAGES.title}</h1>
      <p className="subtitle">{MESSAGES.subtitle}</p>
      <div className="buttons-row">
        <LoveButton onClick={onGiveChance}>{MESSAGES.yesButtonInitial}</LoveButton>
        <RunawayButton />
      </div>
    </React.Fragment>
  );
}

function ConvinceStep({ onConfirm, onBack }) {
  return (
    <div className="confirm-box">
      <h1 className="title">{MESSAGES.convinceTitle}</h1>
      <p className="confirm-phrase">{MESSAGES.convincePhrase}</p>
      <QualitiesList />
      <LoveButton onClick={onConfirm}>{MESSAGES.convinceConfirmButton}</LoveButton>
      <br />
      <button type="button" className="link-btn" onClick={onBack}>
        {MESSAGES.convinceBackButton}
      </button>
    </div>
  );
}

function YesStep() {
  return <div className="final-message">🌻 {MESSAGES.finalMessage} 🌻</div>;
}

// ------------------------------------------------------------
// App: orquesta los tres pasos.
// ------------------------------------------------------------
function App() {
  const [step, setStep] = React.useState('game');

  return (
    <div className="app-shell">
      <SunflowerField />
      <FloatingHearts />

      <div className="card">
        <div className="hero-sunflower">
          <Sunflower size={90} bloomDur="3.5s" bloomDelay="0s" />
        </div>

        {step === 'game' && <GameStep onComplete={() => setStep('flashcards')} />}
        {step === 'flashcards' && <FlashcardsStep onComplete={() => setStep('ask')} />}
        {step === 'ask' && <AskStep onGiveChance={() => setStep('convince')} />}
        {step === 'convince' && (
          <ConvinceStep onConfirm={() => setStep('yes')} onBack={() => setStep('ask')} />
        )}
        {step === 'yes' && <YesStep />}

        <SpotifyEmbed />
      </div>

      <footer className="credits">{MESSAGES.footer}</footer>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);