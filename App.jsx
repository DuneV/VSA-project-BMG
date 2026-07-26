// Flujo:
// 1. "ask"      -> pregunta inicial con los dos botones.
// 2. "convince" -> al presionar "Dame una oportunidad", aparece la frase
//                  para que lo piense: "¿Estás segura? Te amo, eres la
//                  mujer de mi vida".
// 3. "yes"      -> confirmación final, mensaje romántico.
function App() {
  const [step, setStep] = React.useState('ask');

  return (
    <div className="app-shell">
      <SunflowerField />
      <FloatingHearts />

      <div className="card">
        <Sunflower size={90} bloomDur="3.5s" bloomDelay="0s" />

        {step === 'ask' && (
          <AskStep onGiveChance={() => setStep('convince')} />
        )}

        {step === 'convince' && (
          <ConvinceStep
            onConfirm={() => setStep('yes')}
            onBack={() => setStep('ask')}
          />
        )}

        {step === 'yes' && <YesStep />}
      </div>

      <footer className="credits">Hecho con cariño 🌻</footer>
    </div>
  );
}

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
      <p className="confirm-phrase">
        ¿Estás segura? Te amo, eres la mujer de mi vida.
      </p>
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

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
