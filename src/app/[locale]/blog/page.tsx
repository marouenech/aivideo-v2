import { use } from "react";

export default function Blog({
  params,
}: {
  params: Promise<{ locale: "fr" | "en" }>;
}) {
  const { locale } = use(params);
  return (
    <main className="container mx-auto max-w-5xl px-4 py-16">
      <h1 className="text-3xl font-semibold mb-4">Blog</h1>
      <ul className="list-disc pl-5 text-white/80">
        <li>
          {locale === "fr"
            ? "Hooks TikTok qui convertissent"
            : "TikTok hooks that convert"}
        </li>
        <li>
          {locale === "fr"
            ? "Formats vidéo par objectif"
            : "Video formats by objective"}
        </li>
      </ul>
    </main>
  );
}
