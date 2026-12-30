const ROWS = [2, 0, 3, 1, 2];

// A pencil filling in an answer sheet. Decoration only.
export function AnswerSheet()
{
  return (
    <svg className="answer-sheet" viewBox="0 0 400 290" aria-hidden="true">
      <g transform="rotate(-7 150 140)">
        <rect x="52" y="30" width="196" height="236" rx="10" fill="#d99a00" opacity="0.45" />
        <rect x="42" y="20" width="196" height="236" rx="10" fill="#ffffff" />
        <rect x="42" y="20" width="196" height="26" rx="10" fill="#f58aa0" />
        <rect x="42" y="36" width="196" height="10" fill="#f58aa0" />
        {ROWS.map((picked, row) => (
          <g key={row} transform={`translate(0 ${74 + row * 38})`}>
            <text x="62" y="6" fontSize="16" fontWeight="600" fill="#23211c">{row + 1}</text>
            {[0, 1, 2, 3].map((choice) => (
              <circle
                key={choice} cx={98 + choice * 37} cy="0" r="12" strokeWidth="2.5"
                fill={choice === picked && row < 4 ? '#23211c' : '#ffffff'}
                stroke={choice === picked && row < 4 ? '#23211c' : '#f58aa0'}
              />
            ))}
          </g>
        ))}
      </g>
      <g transform="translate(186 205) rotate(-42)">
        <path d="M6 14 L52 32 H262 V-4 H52 Z" fill="#23211c" opacity="0.16" />
        <path d="M0 0 L46 -18 V18 Z" fill="#f3d3a4" />
        <path d="M0 0 L46 6 V18 Z" fill="#dfb57c" />
        <path d="M0 0 L16 -6.3 V6.3 Z" fill="#23211c" />
        <rect x="46" y="-18" width="164" height="12" fill="#5c70f2" />
        <rect x="46" y="-6" width="164" height="12" fill="#3247d9" />
        <rect x="46" y="6" width="164" height="12" fill="#2333a6" />
        <rect x="210" y="-18" width="24" height="36" fill="#c9ccd3" />
        <rect x="216" y="-18" width="4" height="36" fill="#9499a5" />
        <rect x="225" y="-18" width="4" height="36" fill="#9499a5" />
        <path d="M234 -18 H252 Q264 -18 264 -6 V6 Q264 18 252 18 H234 Z" fill="#f58aa0" />
        <path d="M234 6 H264 Q264 18 252 18 H234 Z" fill="#dd6880" />
      </g>
    </svg>
  );
}
