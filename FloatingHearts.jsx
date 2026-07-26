// Capa de corazones que suben lentamente desde abajo, con distinto tamaño,
// velocidad y desplazamiento horizontal, para dar ambiente romántico sutil.
const HEART_LAYOUT = [
  { left: '4%',  size: 16, dur: '9s',  delay: '0s',  drift: '30px' },
  { left: '18%', size: 22, dur: '11s', delay: '2s',  drift: '-20px' },
  { left: '30%', size: 14, dur: '8s',  delay: '4s',  drift: '15px' },
  { left: '46%', size: 20, dur: '10s', delay: '1s',  drift: '-25px' },
  { left: '60%', size: 16, dur: '12s', delay: '3s',  drift: '20px' },
  { left: '74%', size: 24, dur: '9.5s',delay: '5s',  drift: '-15px' },
  { left: '88%', size: 18, dur: '10.5s',delay: '1.5s',drift: '10px' },
  { left: '95%', size: 14, dur: '8.5s',delay: '3.5s',drift: '-30px' },
];

function FloatingHearts() {
  return (
    <div className="hearts-layer">
      {HEART_LAYOUT.map((h, i) => (
        <span
          key={i}
          className="heart"
          style={{
            left: h.left,
            fontSize: h.size,
            animationDuration: h.dur,
            animationDelay: h.delay,
            '--drift': h.drift,
          }}
        >
          💛
        </span>
      ))}
    </div>
  );
}
