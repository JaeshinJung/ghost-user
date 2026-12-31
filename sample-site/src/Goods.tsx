export function Ghost() {
  return <svg width="32" height="34" viewBox="0 0 32 34" aria-hidden="true">
    <path fill="currentColor" d="M2 31V16C2-3 30-3 30 16V31l-7-4-7 5-7-5Z"/>
    <g fill="white"><ellipse cx="12" cy="15" rx="2" ry="3"/><ellipse cx="21" cy="15" rx="2" ry="3"/></g>
  </svg>
}

const art = {
  umbrella: <g transform="rotate(24 120 105)">
    <path d="M120 18v157q0 25-21 17-9-3-9-15" stroke="#273b35" strokeWidth="5" fill="none"/>
    <path d="M120 155v20q0 25-21 17-9-3-9-15" stroke="#905329" strokeWidth="11" strokeLinecap="round" fill="none"/>
    <path fill="#e28a0c" d="M15 117a106 91 0 01210 0q-25-18-50 0-55-18-110 0-25-18-50 0"/>
    <path fill="#ffc22e" d="M15 117Q40 35 120 26q-45 23-55 91-25-18-50 0"/>
    <path fill="#ffcf49" d="M65 117Q70 43 120 26q46 24 55 91-55-18-110 0"/>
    <path fill="#ffb117" d="M120 26q65 12 105 91-25-18-50 0-9-66-55-91"/>
  </g>,
  pack: <g stroke="#283f33" strokeWidth="4">
    <rect x="103" y="17" width="34" height="23" rx="10" fill="none"/>
    <rect x="52" y="103" width="136" height="76" fill="#364c39" rx="13"/>
    <rect x="64" y="34" width="112" height="155" rx="26" fill="#637856"/>
    <rect x="79" y="113" width="82" height="66" rx="12" fill="#849266"/>
    <path fill="#829568" d="M62 60Q61 30 89 30h62q30 0 27 30l-5 27q-52 19-106 0Z"/>
    <path strokeWidth="11" d="M88 72v43m64-43v43"/>
    <path stroke="#bc8956" strokeWidth="14" d="M88 81v11m64-11v11"/>
    <path d="M80 132h80"/>
    <path fill="#ebc188" stroke="none" d="m120 46 15 15-15 15-15-15Z"/>
  </g>,
  bottle: <g transform="rotate(12 120 100)">
    <path stroke="#293f47" strokeWidth="8" fill="none" d="M100 44Q83 9 123 14q24 0 17 30"/>
    <rect x="93" y="34" width="54" height="25" rx="5" fill="#26393c"/>
    <path fill="#517e9e" d="M95 57h50q1 10 11 21v103q0 12-12 12H96q-12 0-12-12V78Z"/>
    <path stroke="#90b2c6" strokeWidth="8" d="M96 80v99"/>
    <path stroke="#38617e" strokeWidth="8" d="M146 80v100"/>
    <path fill="#f2eee2" d="m101 139 15-28 7 12 5-7 12 23Z"/>
  </g>,
  cap: <g transform="rotate(-10 120 110)">
    <path fill="#a44123" d="M65 117 14 146q-16 17 55 22l84-22 61-6Z"/>
    <path fill="#d66237" d="M57 122q2-78 77-78 83 0 80 96-93-17-157-18"/>
    <path fill="#f17e49" d="M57 122q2-78 77-78-29 28-19 79Z"/>
    <path fill="#e56a37" d="M57 120 11 148q33 19 108-24Z"/>
    <ellipse cx="134" cy="44" rx="10" ry="5" fill="#a44123"/>
    <path fill="none" stroke="#ae4828" strokeWidth="2" d="M134 44q54 22 44 89"/>
    <path fill="#fff3d9" d="m69 101 18-30 7 14 6-5 6 21Z"/>
  </g>
}

export function Goods({id}: {id:keyof typeof art}) {
  return <svg className="goods" viewBox="0 0 240 215" aria-hidden="true">{art[id]}</svg>
}
