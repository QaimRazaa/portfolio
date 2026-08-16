const snippets = [
  { text: "() => {}", top: "14%", left: "6%", rotate: -14, duration: "9s" },
  { text: "<Widget/>", top: "18%", left: "78%", rotate: 10, duration: "11s" },
  { text: "await", top: "38%", left: "4%", rotate: -6, duration: "8s" },
  { text: "===", top: "58%", left: "12%", rotate: 18, duration: "10s" },
  { text: "BuildContext", top: "28%", left: "42%", rotate: -8, duration: "12s" },
  { text: "Riverpod", top: "68%", left: "74%", rotate: 12, duration: "9.5s" },
  { text: "Dart", top: "78%", left: "8%", rotate: -10, duration: "7.5s" },
  { text: "Flutter", top: "48%", left: "82%", rotate: 7, duration: "10.5s" },
  { text: "{}", top: "72%", left: "48%", rotate: -20, duration: "8.5s" },
  { text: "setState", top: "8%", left: "52%", rotate: 6, duration: "11.5s" },
];

export function FloatingWords() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
      {snippets.map((item) => (
        <span
          key={`${item.text}-${item.top}`}
          className="float-bit"
          style={{
            top: item.top,
            left: item.left,
            animationDuration: item.duration,
            ["--rot" as string]: `${item.rotate}deg`,
          }}
        >
          {item.text}
        </span>
      ))}
    </div>
  );
}
