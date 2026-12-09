const points = [
  [88, 208], [185, 98], [294, 145], [403, 65], [516, 115], [637, 29],
  [721, 127], [816, 71], [950, 164], [1039, 268], [934, 359], [1069, 417],
  [815, 436], [694, 366], [591, 460], [495, 335], [405, 431], [292, 355],
  [169, 426], [103, 326], [240, 252], [383, 235], [527, 222], [660, 246],
  [779, 263], [891, 259],
];

const links = [
  [0, 1, 2, 19, 20], [1, 2, 3, 20], [2, 3, 4, 20, 21], [3, 4, 5, 21],
  [4, 5, 6, 21, 22], [5, 6, 7], [6, 7, 8, 22, 23, 24], [7, 8, 25],
  [8, 9, 24, 25], [9, 10, 11, 25], [10, 11, 12, 24, 25],
  [11, 12], [12, 13, 14, 24], [13, 14, 15, 23, 24], [14, 15, 16],
  [15, 16, 17, 21, 22, 23], [16, 17, 18], [17, 18, 19, 20, 21],
  [18, 19, 20], [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25],
];

export default function HeroNetwork() {
  return <svg className="hero-network" viewBox="0 0 1160 500" aria-hidden="true" focusable="false">
    <g className="hero-network-links">
      {links.flatMap(([from, ...targets]) => targets.map(to => (
        <line key={from + '-' + to} x1={points[from][0]} y1={points[from][1]} x2={points[to][0]} y2={points[to][1]} />
      )))}
    </g>
    {points.map(([x, y], index) => (
      <circle key={x} className={index % 5 === 0 ? 'hero-network-node is-bright' : 'hero-network-node'}
        cx={x} cy={y} r={index % 3 === 0 ? 5 : 3} />
    ))}
  </svg>;
}
