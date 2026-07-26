// Botón travieso: cada vez que el cursor se acerca, se mueve a otro lugar
// dentro de la fila de botones. Después de varios intentos "se rinde" y
// se deja atrapar, con un mensaje tierno.
function RunawayButton({ onGiveUp }) {
  const maxDodges = 6;
  const [dodges, setDodges] = React.useState(0);
  const [pos, setPos] = React.useState({ x: 0, y: 0 });
  const [caught, setCaught] = React.useState(false);
  const containerRef = React.useRef(null);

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
      // Aún no se rinde: un último esquive por si acaso.
      dodge();
      return;
    }
    setCaught(true);
    if (onGiveUp) onGiveUp();
  }

  return (
    <button
      ref={containerRef}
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
