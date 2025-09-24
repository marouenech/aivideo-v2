"use client";
import { useState } from "react";
import { useParams, useSearchParams } from "next/navigation";

export default function ContactPage() {
  const { locale } = useParams<{ locale: "fr" | "en" }>();
  const sp = useSearchParams();
  const prefillPlan = sp.get("plan") ?? "";
  const prefillType = sp.get("type") ?? "";
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  async function onSubmit(formData: FormData) {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Bad response");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <main className="container mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-semibold mb-6">
        {locale === "fr" ? "Demander un devis vidéo" : "Request a video quote"}
      </h1>
      <form action={onSubmit} className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <input
            required
            name="name"
            placeholder={locale === "fr" ? "Nom" : "Name"}
            className="rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-white/30"
          />
          <input
            required
            type="email"
            name="email"
            placeholder="Email"
            className="rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-white/30"
          />
        </div>
        <input
          name="company"
          placeholder={
            locale === "fr" ? "Société (optionnel)" : "Company (optional)"
          }
          className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3"
        />
        <div className="grid md:grid-cols-2 gap-4">
          <select
            name="goal"
            className="rounded-xl bg-white/5 border border-white/10 px-4 py-3"
          >
            <option value="sales">
              {locale === "fr" ? "Ventes" : "Sales"}
            </option>
            <option value="traffic">
              {locale === "fr" ? "Trafic" : "Traffic"}
            </option>
            <option value="launch">
              {locale === "fr" ? "Lancement" : "Launch"}
            </option>
            <option value="ugc">UGC</option>
          </select>
          <select
            name="offer"
            defaultValue={prefillPlan || ""}
            className="rounded-xl bg-white/5 border border-white/10 px-4 py-3"
          >
            <option value="">
              {locale === "fr" ? "Offre souhaitée" : "Desired plan"}
            </option>
            <option>Starter</option>
            <option>Pro</option>
            <option>Premium</option>
          </select>
        </div>
        <input
          name="product"
          placeholder={
            locale === "fr" ? "Lien produit / site" : "Product / website link"
          }
          className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3"
        />
        <div className="grid md:grid-cols-2 gap-4">
          <input
            name="deadline"
            placeholder={locale === "fr" ? "Deadline" : "Deadline"}
            className="rounded-xl bg-white/5 border border-white/10 px-4 py-3"
          />
          <input
            name="budget"
            placeholder={
              locale === "fr" ? "Budget indicatif" : "Indicative budget"
            }
            className="rounded-xl bg-white/5 border border-white/10 px-4 py-3"
          />
        </div>
        <label className="flex items-center gap-2 text-sm text-white/80">
          <input type="checkbox" name="hooks" className="accent-white" />
          {locale === "fr"
            ? "Recevoir 3 hooks gratuits adaptés à ma cible"
            : "Get 3 free hooks tailored to my audience"}
        </label>
        <input type="hidden" name="type" value={prefillType} />
        <button
          disabled={status === "loading"}
          className="inline-flex items-center rounded-full bg-white text-black px-5 py-3 text-sm font-medium hover:bg-white/90"
        >
          {status === "loading"
            ? locale === "fr"
              ? "Envoi…"
              : "Sending…"
            : locale === "fr"
            ? "Envoyer"
            : "Send"}
        </button>
        {status === "success" && (
          <p className="text-emerald-400 text-sm">
            {locale === "fr"
              ? "Merci ! Nous revenons vers vous rapidement."
              : "Thanks! We’ll get back to you shortly."}
          </p>
        )}
        {status === "error" && (
          <p className="text-rose-400 text-sm">
            {locale === "fr"
              ? "Erreur d’envoi. Réessayez."
              : "Send error. Please retry."}
          </p>
        )}
      </form>
    </main>
  );
}
