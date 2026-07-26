// Campo de girasoles de fondo. Cada uno tiene su propia posición, tamaño
// y tiempos de animación para que el balanceo se vea natural, no sincronizado.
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
            style={{
              width: '100%',
              height: '100%',
              animationDuration: p.swayDur,
              animationDelay: p.swayDelay,
            }}
          >
            <Sunflower size={p.size} bloomDur={p.bloomDur} bloomDelay={p.bloomDelay} />
          </div>
        </div>
      ))}
    </div>
  );
}
