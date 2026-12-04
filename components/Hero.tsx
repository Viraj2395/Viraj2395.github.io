import { siteConfig } from "@/config";
import SocialLinks from "./SocialLinks";

const symbols = [
  { x: 50, y: 50, size: 24, rotate: -15, text: "</>" },
  { x: 150, y: 100, size: 20, rotate: 10, text: "{}" },
  { x: 250, y: 80, size: 18, rotate: -5, text: "=>" },
  { x: 100, y: 200, size: 22, rotate: 15, text: "[]" },
  { x: 300, y: 180, size: 20, rotate: -10, text: "<>" },
  { x: 200, y: 250, size: 24, rotate: 5, text: "()" },
  { x: 50, y: 320, size: 18, rotate: -8, text: "::" },
  { x: 350, y: 300, size: 22, rotate: 12, text: "==" },
  { x: 150, y: 350, size: 20, rotate: -15, text: "++" },
  { x: 250, y: 370, size: 24, rotate: 8, text: ";" },
];

export default function Hero() {
  const accent = siteConfig.accentColor;

  return (
    <div
      id="hero"
      className="relative isolate overflow-hidden bg-white py-24 md:h-screen"
      style={{ "--accent-color": accent } as React.CSSProperties}
    >
      {/* Gradient overlay */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: `radial-gradient(ellipse 800px 1200px at 0% 0%, ${accent}40 0%, ${accent}25 20%, ${accent}10 40%, rgba(255, 255, 255, 0.3) 70%, rgba(255, 255, 255, 0.8) 90%, white 100%)`,
        }}
      />
      <svg
        aria-hidden="true"
        className="absolute inset-0 -z-10 size-full stroke-gray-200 [mask-image:radial-gradient(100%_100%_at_top_right,white,transparent)]"
      >
        <defs>
          <pattern x="50%" y={-1} id="hero-grid" width={200} height={200} patternUnits="userSpaceOnUse">
            <path d="M.5 200V.5H200" fill="none" />
          </pattern>
          <pattern id="programming-symbols" x="0" y="0" width="400" height="400" patternUnits="userSpaceOnUse">
            {symbols.map((s) => (
              <text
                key={`${s.x}-${s.y}`}
                x={s.x}
                y={s.y}
                fill={accent}
                fontFamily="monospace"
                fontSize={s.size}
                transform={`rotate(${s.rotate})`}
              >
                {s.text}
              </text>
            ))}
          </pattern>
        </defs>
        <rect fill="url(#programming-symbols)" width="100%" height="100%" opacity="0.2" />
        <rect fill="url(#hero-grid)" width="100%" height="100%" strokeWidth={0} />
      </svg>

      <div className="h-full mx-auto p-8 sm:p-12 md:p-24 flex items-center">
        <div>
          <h2 className="text-pretty text-xl sm:text-2xl md:text-5xl font-bold tracking-tight text-gray-700 animate-fade-in">
            Hello! 💻
          </h2>
          <h1 className="mt-6 sm:mt-8 md:mt-10 text-pretty text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold tracking-tight text-gray-800 animate-fade-in animation-delay-200">
            I&apos;m <span style={{ color: accent }}>{siteConfig.name}</span>
          </h1>
          <p className="mt-4 sm:mt-6 md:mt-8 text-pretty text-base sm:text-lg md:text-xl/8 font-medium text-gray-600 animate-fade-in animation-delay-400">
            {siteConfig.title}
          </p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12 md:p-24 flex gap-x-4 sm:gap-x-6 md:gap-x-8 text-gray-700 animate-fade-in animation-delay-600">
        <SocialLinks
          linkClassName="transition-colors duration-300 hover:text-[var(--accent-color)]"
          iconClassName="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8"
        />
      </div>
    </div>
  );
}
