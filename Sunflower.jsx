// Componente base: un girasol dibujado en SVG.
// Se reutiliza tanto en el campo de fondo como en el ícono grande de la tarjeta.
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
