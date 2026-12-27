// src/components/LabArt.jsx: one small drawing for each lab, of what the lab really shows. The colours are those of the lab.
const ART = {
  probetip: <><path d="M0 48h64c10 0 10-30 22-30s14 60 28 60 14-60 28-60 14 60 28 60 12-30 22-30h48" /><circle cx="114" cy="78" r="6" className="f" /></>,
  regwire: <><path d="M8 30h36V14h40v16h40V14h40v16h68M8 62h72V46h80v16h72M8 84h224" /><path d="M124 6v84" strokeDasharray="4 5" /></>,
  busstop: <><path d="M20 30h200M20 48h200M20 66h200" /><path d="M56 12v72M120 12v72M184 12v72" strokeWidth="2" /><circle cx="56" cy="30" r="7" className="f" /><circle cx="120" cy="66" r="7" className="f" /><circle cx="184" cy="48" r="7" className="f" /></>,
  patchcord: <><path d="M62 48h36M142 48h36" /><rect x="32" y="34" width="28" height="28" rx="3" /><circle cx="192" cy="48" r="14" /><path d="M108 36l24 24M132 36l-24 24" strokeWidth="5" /></>,
  rowcall: <><path d="M40 16h160v64H40zM40 32h160M40 64h160M94 16v64" /><path d="M40 48h160" strokeWidth="16" opacity="0.35" /><path d="M54 48h26M108 48h70" strokeDasharray="5 5" /></>,
  lockstep: <><path d="M34 26h172M34 48h172M34 70h172" strokeWidth="2" /><path d="M78 26v22M126 48v22" strokeWidth="2" /><rect x="34" y="17" width="56" height="18" className="f" /><rect x="90" y="39" width="48" height="18" className="f" /><rect x="138" y="61" width="40" height="18" className="f" /><rect x="178" y="17" width="28" height="18" className="f" /></>,
  tapehead: <><rect x="14" y="40" width="212" height="34" className="f" />{[24, 56, 88, 152, 184].map((x) => <path key={x} d={`M${x} 47h26v20h-26z`} fill="#ff9ecb" stroke="none" />)}<path d="M120 47h26v20h-26z" fill="#fff" stroke="none" /><path d="M118 12h30L133 34z" className="f" /></>,
  losscurve: <><path d="M34 8v78h176" /><path d="M52 14C62 56 96 74 200 76" /><path d="M52 16C66 62 116 62 200 26" stroke="#e2341d" /><circle cx="112" cy="54" r="7" className="f" /></>,
  bigoak: <><path d="M120 20L70 48M120 20L170 48M70 48L44 78M70 48L96 78M170 48L196 78" />{[[120, 18], [70, 48], [170, 48], [44, 78], [96, 78], [196, 78]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r="10" className={i === 4 ? '' : 'f'} fill={i === 4 ? '#ffd640' : undefined} />)}</>,
  pullthread: <><path d="M68 22h104M68 48c50 0 54 26 104 26M68 48c50 0 54-26 104-26M68 74h24" /><rect x="34" y="12" width="34" height="20" className="f" /><rect x="34" y="38" width="34" height="20" className="f" /><rect x="34" y="64" width="34" height="20" /><rect x="172" y="12" width="34" height="20" className="f" /><rect x="172" y="64" width="34" height="20" className="f" /></>,
  casetrail: <><path d="M40 60h160M40 60C54 12 134 12 148 60" strokeWidth="6" />{[40, 94, 148, 200].map((x) => <circle key={x} cx={x} cy="60" r="9" className="o" />)}</>,
};
export default function LabArt({ id }) { return <svg viewBox="0 0 240 96" aria-hidden="true" preserveAspectRatio="xMidYMid slice">{ART[id]}</svg>; }
