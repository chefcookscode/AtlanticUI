import { useId } from "react";
import { ComparisonSlider } from "@/components/ui/comparison-slider";

function AlpineLake({ night = false }: { night?: boolean }) {
  const id = useId();
  const light = night ? "#e6f8ff" : "#fff8d6";
  const x = night ? 563 : 237;
  const ink = night ? "#080d25" : "#471f30";

  return (
    <svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" className="size-full">
      <defs>
        <linearGradient id={`${id}-sky`} x2="0" y2="1">
          <stop stopColor={night ? "#070825" : "#ec6e52"} />
          <stop offset=".6" stopColor={night ? "#5654aa" : "#ffdc98"} />
          <stop offset="1" stopColor={night ? "#11153d" : "#ee7a59"} />
        </linearGradient>
        <radialGradient id={`${id}-glow`}>
          <stop stopColor={light} stopOpacity=".65" />
          <stop offset="1" stopColor={light} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="400" fill={`url(#${id}-sky)`} />
      {night ? (
        Array.from({ length: 65 }, (_, i) => (
          <circle key={i} cx={(i * 137) % 800} cy={(i * i * 17) % 163} r={i % 4 ? 1 : 1.7} fill={light} />
        ))
      ) : (
        <path d="M326 77q7 0 11 6 3-8 11-9m8-17q5 0 8 4 2-5 7-6m-69 39q4 0 7 4 2-5 6-6" stroke={ink} strokeWidth="2" fill="none" />
      )}
      <circle cx={x} cy="117" r="127" fill={`url(#${id}-glow)`} />
      <circle cx={x} cy="117" r={night ? 33 : 53} fill={light} />
      <path d="M0 149 81 108 179 178 235 139 279 167 389 92 448 148 474 139 544 193 668 120 800 164V248H0Z" fill={night ? "#48468e" : "#ec8955"} />
      <path d="m310 146 79-54 59 56-45-23-8 9-26-10-14 11-4-7Z" fill={light} opacity=".7" />
      <path d="M0 92 93 134 187 207 249 185 420 239 619 170 642 179 735 94 800 122V252H0Z" fill={night ? "#25295f" : "#bb5142"} />
      <path d="M0 168 71 187 183 230 334 254H0ZM800 158 684 210 573 228 467 254H800Z" fill={night ? "#18193f" : "#80313b"} />
      <g stroke={light} strokeLinecap="round">
        {Array.from({ length: 19 }, (_, i) => (
          <path key={i} d={`M${x - 46 + (i * 19) % 40} ${263 + i * 6}h${60 - i * 2}`} opacity={0.7 - i * 0.03} strokeWidth="3" />
        ))}
      </g>
      <g fill={ink}>
        <path d="M0 258Q62 283 121 304L308 354 397 367 492 353 627 299 800 274V400H0Z" />
        {[18, 58, 94, 124, 142, 626, 661, 688, 714, 760, 792].map((left, i) => (
          <path
            key={left}
            transform={`translate(${left} ${330 - Math.abs(left - 400) / 8}) scale(${0.55 + ((i * 7) % 11) / 13})`}
            d="M0-100-15-58H-9L-22-31H-13L-30 0H-4V24H4V0H30L13-31H22L9-58H15Z"
          />
        ))}
      </g>
    </svg>
  );
}

export function ComparisonSliderDemo() {
  return (
    <div className="mx-auto w-full max-w-2xl px-1">
      <ComparisonSlider
        label="Compare the same alpine lake at sunrise and midnight"
        before={<AlpineLake />}
        after={<AlpineLake night />}
        beforeLabel="Sunrise"
        afterLabel="Midnight"
        className="aspect-[4/3] sm:aspect-[2/1]"
      />
    </div>
  );
}
