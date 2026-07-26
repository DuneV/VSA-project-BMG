// Botón principal: "Dame una oportunidad". Al presionarlo, no confirma de
// inmediato — dispara la fase de "piénsalo" en el componente padre.
function LoveButton({ onClick, children }) {
  return (
    <button type="button" className="romantic-btn btn-yes" onClick={onClick}>
      {children}
    </button>
  );
}
