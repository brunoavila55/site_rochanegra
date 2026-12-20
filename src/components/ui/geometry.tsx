export function Geometry() {
  return (
    <svg
      className="geometry"
      aria-hidden="true"
      viewBox="0 0 300 300"
      fill="none"
      stroke="currentColor"
      strokeWidth=".75"
    >
      <g className="orbit" opacity=".64">
        <circle cx="150" cy="150" r="122" strokeDasharray="1 4" />
        <circle cx="150" cy="150" r="112" />
        <circle cx="150" cy="150" r="105" strokeWidth=".5" />
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 30} 150 150)`}>
            <path d="M150 6v42M147 30h6" />
            <circle cx="150" cy="38" r="2" fill="currentColor" />
          </g>
        ))}
      </g>
      <g opacity=".45" strokeWidth=".6">
        <path
          data-draw=""
          d="M150 19 280 150 150 281 20 150ZM58 58H242V242H58Z"
        />
        <path d="M150 38 247 206H53ZM150 262 247 94H53Z" />
      </g>
      {[0, 90, 180, 270].map((d) => (
        <path
          key={d}
          transform={`rotate(${d} 150 150)`}
          fill="currentColor"
          d="M150 10l2.2 10 7 2-7 2-2.2 10-2.2-10-7-2 7-2Z"
        />
      ))}
    </svg>
  );
}
export function Ornament() {
  return (
    <div aria-hidden="true" className="ornament">
      <i />
      <svg width="52" height="22" viewBox="0 0 52 22" fill="currentColor">
        <path d="M26 0Q27 10 36 11Q27 12 26 22Q25 12 16 11Q25 10 26 0M8 8l3 3-3 3-3-3zm36 0 3 3-3 3-3-3z" />
      </svg>
      <i />
    </div>
  );
}
