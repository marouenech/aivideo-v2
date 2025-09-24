import { use } from "react";

export default function Portfolio({
  params,
}: {
  params: Promise<{ locale: "fr" | "en" }>;
}) {
  const { locale } = use(params);
  return (
    <main className="container mx-auto max-w-5xl px-4 py-16">
      <h1 className="text-3xl font-semibold mb-4">
        {locale === "fr" ? "Portfolio" : "Portfolio"}
      </h1>
      <p className="text-white/80">
        {locale === "fr"
          ? "Des exemples arrivent prochainement…"
          : "Examples coming soon…"}
      </p>
    </main>
  );
}
