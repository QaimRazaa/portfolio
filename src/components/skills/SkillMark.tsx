const skillIcons: Record<string, string> = {
  Flutter: "devicon-flutter-plain colored",
  Dart: "devicon-dart-plain colored",
  Firebase: "devicon-firebase-plain colored",
  SQLite: "devicon-sqlite-plain colored",
  Postman: "devicon-postman-plain colored",
  "Google Maps API": "devicon-google-plain colored",
  "GitHub Actions": "devicon-githubactions-plain colored",
  "Git & GitHub": "devicon-github-original colored",
  "VS Code": "devicon-vscode-plain colored",
  "Android Studio": "devicon-androidstudio-plain colored",
  Swagger: "devicon-swagger-plain colored",
  "Play Store": "devicon-android-plain colored",
  "App Store": "devicon-apple-original colored",
  iOS: "devicon-apple-original colored",
  Android: "devicon-android-plain colored",
  "REST APIs": "devicon-openapi-plain colored",
};

export function SkillMark({
  name,
  size = "sm",
}: {
  name: string;
  size?: "sm" | "md";
}) {
  const icon = skillIcons[name];
  if (!icon) return null;

  return (
    <i
      className={`${icon} leading-none ${size === "md" ? "text-[22px]" : "text-[14px]"}`}
      aria-hidden
    />
  );
}
