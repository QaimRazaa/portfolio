import { SkillMark } from "./SkillMark";

const ICON = 44;

const rings = [
  { radius: 70, duration: "26s", items: ["Flutter", "Dart", "Firebase"] },
  { radius: 118, duration: "38s", reverse: true, items: ["VS Code", "Git & GitHub", "SQLite", "Postman"] },
  {
    radius: 166,
    duration: "54s",
    items: ["Play Store", "App Store", "Android Studio", "GitHub Actions", "Google Maps API", "Swagger"],
  },
];

function OrbitRing({
  radius,
  duration,
  reverse,
  items,
}: {
  radius: number;
  duration: string;
  reverse?: boolean;
  items: string[];
}) {
  const dir = reverse ? "orbit-reverse" : "";

  return (
    <>
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 rounded-full border border-accent/25"
        style={{
          width: radius * 2,
          height: radius * 2,
          transform: "translate(-50%, -50%)",
        }}
      />
      <div className={`orbit-spin absolute inset-0 ${dir}`} style={{ animationDuration: duration }}>
        {items.map((name, i) => {
          const angle = (360 / items.length) * i;
          return (
            <div
              key={name}
              className="pointer-events-auto absolute left-1/2 top-1/2"
              style={{
                width: ICON,
                height: ICON,
                marginLeft: -ICON / 2,
                marginTop: -ICON / 2,
                transform: `rotate(${angle}deg) translate(${radius}px)`,
              }}
            >
              <div className={`orbit-counter flex h-full w-full ${dir}`} style={{ animationDuration: duration }}>
                <span
                  title={name}
                  className="flex h-full w-full items-center justify-center rounded-full border border-border bg-card shadow-[0_0_16px_color-mix(in_oklab,var(--accent)_20%,transparent)] transition-transform duration-300 hover:scale-110 hover:border-accent/70"
                >
                  <SkillMark name={name} size="md" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export function SkillOrbit() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px]">
      <div className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--accent)_50%,transparent)_0%,transparent_70%)]" />
      {Array.from({ length: 22 }, (_, i) => (
        <span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-accent"
          style={{
            left: `calc(50% + ${Math.sin(i * 1.7) * (8 + (i % 6) * 2.5)}px)`,
            top: `calc(50% + ${Math.cos(i * 1.3) * (7 + (i % 5) * 2.5)}px)`,
            opacity: 0.28 + (i % 5) * 0.1,
          }}
        />
      ))}
      {rings.map((ring) => (
        <OrbitRing key={ring.radius} {...ring} />
      ))}
    </div>
  );
}
