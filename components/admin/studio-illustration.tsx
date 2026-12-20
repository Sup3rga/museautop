const BARS = [18, 34, 52, 30, 44, 22];

function Screen() {
  return (
    <g>
      <rect x="150" y="196" width="20" height="34" fill="#c9cff5" />
      <rect x="126" y="226" width="68" height="8" rx="4" fill="#e4e7fd" />
      <rect x="66" y="64" width="188" height="134" rx="14" fill="#3d4675" />
      <rect x="76" y="74" width="168" height="114" rx="6" fill="#fff" />
      <rect x="88" y="86" width="62" height="44" rx="5" fill="#ffb36b" />
      <path d="M88 130l20-22 14 13 10-9 18 18z" fill="#f4845f" />
      <path d="M162 92h68M162 106h68M162 120h44" stroke="#c9cff5" strokeWidth="6" strokeLinecap="round" />
      {BARS.map((height, index) => (
        <rect key={height} x={90 + index * 25} y={178 - height * 0.7} width="14" height={height * 0.7} rx="3" fill="#12172d" />
      ))}
    </g>
  );
}

function Turntable() {
  return (
    <g>
      <rect x="262" y="208" width="104" height="26" rx="7" fill="#f4845f" />
      <ellipse cx="308" cy="207" rx="40" ry="11" fill="#3d4675" />
      <ellipse cx="308" cy="207" rx="26" ry="7" fill="none" stroke="#4b528f" strokeWidth="1.5" />
      <ellipse cx="308" cy="207" rx="11" ry="3.5" fill="#ffd166" />
      <path d="M354 204V184l-30 17" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Headphones() {
  return (
    <g>
      <path d="M15 212v-20a17 17 0 0 1 34 0v20" fill="none" stroke="#3d4675" strokeWidth="8" />
      <rect x="6" y="202" width="18" height="32" rx="9" fill="#ffd166" />
      <rect x="40" y="202" width="18" height="32" rx="9" fill="#ffd166" />
    </g>
  );
}

function Notes() {
  return (
    <g fill="#fff" stroke="#fff" strokeWidth="4" strokeLinecap="round">
      <path d="M300 118V78l30-8v40" fill="none" />
      <ellipse cx="292" cy="119" rx="8" ry="6" />
      <ellipse cx="322" cy="111" rx="8" ry="6" />
      <path d="M38 118V92q14 2 16 16" fill="none" />
      <ellipse cx="31" cy="119" rx="7" ry="5" />
    </g>
  );
}

export function StudioIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 380 300" className={className} preserveAspectRatio="xMidYMax meet" aria-hidden>
      <circle cx="190" cy="150" r="128" fill="#fff" opacity="0.1" />
      <Notes />
      <Screen />
      <Turntable />
      <Headphones />
      <rect x="4" y="234" width="372" height="10" rx="5" fill="#3d4675" />
      <path d="M40 244v52M340 244v52" stroke="#3d4675" strokeWidth="9" strokeLinecap="round" />
    </svg>
  );
}
