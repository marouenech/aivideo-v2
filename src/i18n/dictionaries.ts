export type Locale = "fr" | "en";

type Dict = {
  seo: { title: string; description: string; keywords: string[] };
  nav: {
    home: string;
    offers: string;
    contact: string;
    portfolio: string;
    blog: string;
    lang: string;
  };
  hero: { h1: string; sub: string; ctaPrimary: string; ctaSecondary: string };
  problem: { title: string; bullets: string[]; conclusion: string };
  solution: {
    title: string;
    body: string[];
    gains: string[];
    microCta: string;
  };
  steps: {
    title: string;
    items: { title: string; desc: string }[];
    foot: string;
  };
  why: { title: string; body: string };
  pricing: {
    title: string;
    currency: string;
    note: string;
    cta: string;
    plans: {
      name: string;
      price: string;
      features: string[];
      badge?: string;
    }[];
  };
  proof: { title: string; quotes: { text: string; author: string }[] };
  guarantee: { title: string; items: string[]; cta: string };
  ugc: {
    title: string;
    body: string[];
    benefits: string[];
    cta: string;
    videoUrl?: string;
  };
  faq: { title: string; items: { q: string; a: string }[] };
  summary: { title: string; bullets: string[]; cta: string };
};

export const dictionaries: Record<Locale, Dict> = {
  fr: {
    seo: {
      title: "Vidéos marketing IA à Genève – Rapides, belles et efficaces",
      description:
        "Des vidéos courtes qui convertissent. IA + créatifs humains, délais rapides, prix clairs. UGC IA, formats TikTok/Instagram. Demandez un devis.",
      keywords: [
        "vidéos marketing IA Genève",
        "vidéos UGC IA",
        "agence vidéo réseaux sociaux",
        "création de vidéos pour PME",
        "vidéos TikTok/Reels Suisse",
        "vidéos publicitaires courtes",
      ],
    },
    nav: {
      home: "Accueil",
      offers: "Offres",
      contact: "Contact",
      portfolio: "Portfolio",
      blog: "Blog",
      lang: "Français",
    },
    hero: {
      h1: "🎬 Des vidéos qui captent l’attention… et génèrent des ventes",
      sub: "Nous combinons la vitesse de l’IA avec l’œil d’un vrai créatif. Résultat : des vidéos courtes, belles et efficaces, taillées pour vos réseaux.",
      ctaPrimary: "Créer ma vidéo maintenant",
      ctaSecondary: "Voir les offres",
    },
    problem: {
      title: "Le problème",
      bullets: [
        "Vous dirigez une PME, une boutique en ligne ou une marque beauté.",
        "Les vidéos basiques ne retiennent plus personne.",
        "Produire du bon contenu prend du temps… et coûte cher.",
        "Sans visuels percutants, vos campagnes s’essoufflent.",
      ],
      conclusion:
        "Vous n’avez pas besoin de plus de vidéos. Vous avez besoin de meilleures vidéos.",
    },
    solution: {
      title: "La solution : IA + expertise humaine",
      body: [
        "L’IA accélère. Nos créatifs affinent, rythment, ajoutent l’émotion.",
        "Ensemble, on livre des vidéos qui se regardent jusqu’au bout et qui donnent envie de cliquer.",
      ],
      gains: [
        "Délais rapides : quelques jours, pas des semaines.",
        "Prix clairs et accessibles.",
        "Un rendu propre, moderne, scroll-stopper.",
        "Formats prêts pour Facebook, Instagram, TikTok, Google.",
        "Zéro friction : vous commandez → nous livrons.",
      ],
      microCta: "Démarrer mon projet",
    },
    steps: {
      title: "Comment ça marche",
      items: [
        {
          title: "Brief express",
          desc: "Vous nous dites l’objectif et la cible (10 minutes).",
        },
        {
          title: "Création",
          desc: "Script, montage, musique libre de droits, déclinaisons format.",
        },
        {
          title: "Livraison & ajustements",
          desc: "On peaufine jusqu’à ce que ce soit vraiment vous.",
        },
      ],
      foot: "Simple. Rapide. Mesurable.",
    },
    why: {
      title: "Pourquoi ça marche ?",
      body: "Parce qu’on ne s’arrête pas au généré par IA. Chaque vidéo est finie par un humain : choix du rythme, accents émotionnels, transitions qui donnent du mouvement. C’est la rencontre innovation + savoir-faire.",
    },
    pricing: {
      title: "Offres & tarifs (CHF)",
      currency: "CHF",
      note: "Paiement sécurisé · Facture Suisse · Remise multi-mois sur demande",
      cta: "Choisir mon pack",
      plans: [
        {
          name: "Starter",
          price: "190.–",
          features: [
            "1 vidéo courte (≤ 30 s)",
            "Musique libre de droits",
            "Format vertical",
          ],
        },
        {
          name: "Pro",
          badge: "⭐ Recommandé",
          price: "490.–",
          features: [
            "3 vidéos (≤ 45 s)",
            "Musique + texte animé",
            "Formats multi-réseaux",
          ],
        },
        {
          name: "Premium",
          price: "890.–",
          features: [
            "5 vidéos (≤ 60 s)",
            "Personnalisation avancée",
            "Déclinaisons multi-plateformes",
          ],
        },
      ],
    },
    proof: {
      title: "Preuves & résultats",
      quotes: [
        {
          text: "On a doublé le CTR de nos pubs Facebook en deux semaines.",
          author: "Sophie, e-commerce beauté",
        },
        {
          text: "Rapide, pro et abordable. Enfin une solution pensée pour les PME.",
          author: "Marc, fondateur",
        },
      ],
    },
    guarantee: {
      title: "Garantie & sérénité",
      items: [
        "✅ Satisfaction garantie : ajustements inclus si ça ne colle pas à votre image.",
        "✅ Sans engagement : testez avec 1 vidéo, mesurez l’impact.",
      ],
      cta: "Commander sans risque",
    },
    ugc: {
      title: "UGC IA — de vrais clients, sans tourner une seule scène",
      body: [
        "Les contenus UGC dominent les réseaux car ils ressemblent à des avis authentiques.",
        "Nous créons des UGC pilotés par IA qui parlent comme votre audience.",
      ],
      benefits: [
        "Avatars réalistes qui présentent votre produit comme un vrai utilisateur",
        "Scripts adaptés à votre marché (ton, objections, argumentaires)",
        "Montage au format créateur (TikTok / Reels)",
        "Variantes rapides : langues, angles, hooks, formats — parfait pour l’A/B testing",
        "Aucun influenceur à gérer. Aucun tournage.",
        "Des vidéos crédibles, prêtes à publier, qui inspirent confiance et poussent à l’achat.",
      ],
      cta: "Obtenir un UGC IA pour mon produit",
      videoUrl:
        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    },
    faq: {
      title: "FAQ",
      items: [
        {
          q: "Combien de temps pour livrer ?",
          a: "3 à 7 jours selon l’offre.",
        },
        {
          q: "Peut-on ajouter notre charte graphique ?",
          a: "Oui, police, couleurs, ton, exemples.",
        },
        {
          q: "Avez-vous des droits musicaux ?",
          a: "Oui, musiques 100 % libres de droits commerciales.",
        },
        {
          q: "Et si la vidéo ne nous convient pas ?",
          a: "On ajuste jusqu’à correspondre au brief initial.",
        },
      ],
    },
    summary: {
      title: "En résumé",
      bullets: [
        "Des vidéos modernes et mémorables",
        "Une exécution rapide et abordable",
        "Le bon dosage IA + créativité humaine",
      ],
      cta: "Donnez de la puissance à vos campagnes",
    },
  },
  en: {
    seo: {
      title: "AI video marketing in Geneva – Fast, beautiful, effective",
      description:
        "Short videos that convert. AI + human creatives, fast turnaround, clear pricing. AI UGC, TikTok/Instagram formats. Request a quote.",
      keywords: [
        "ai video marketing geneva",
        "ai ugc videos",
        "social video agency",
        "video creation for smbs",
        "tiktok reels videos switzerland",
        "short ads videos",
      ],
    },
    nav: {
      home: "Home",
      offers: "Offers",
      contact: "Contact",
      portfolio: "Portfolio",
      blog: "Blog",
      lang: "English",
    },
    hero: {
      h1: "🎬 Videos that grab attention… and drive sales",
      sub: "We combine AI speed with a real creative eye. Result: short, beautiful, and effective videos tailored for your social channels.",
      ctaPrimary: "Create my video now",
      ctaSecondary: "See offers",
    },
    problem: {
      title: "The problem",
      bullets: [
        "You run an SMB, online shop or beauty brand.",
        "Basic videos no longer keep anyone’s attention.",
        "Producing good content takes time and costs money.",
        "Without striking visuals, campaigns fizzle out.",
      ],
      conclusion: "You don’t need more videos. You need better videos.",
    },
    solution: {
      title: "The solution: AI + human expertise",
      body: [
        "AI accelerates. Our creatives refine, pace, and add emotion.",
        "Together, we deliver watch-to-the-end videos that make people click.",
      ],
      gains: [
        "Fast turnaround: days, not weeks.",
        "Clear and accessible pricing.",
        "Clean, modern, scroll-stopping look.",
        "Formats ready for Facebook, Instagram, TikTok, Google.",
        "Zero friction: you order → we deliver.",
      ],
      microCta: "Start my project",
    },
    steps: {
      title: "How it works",
      items: [
        {
          title: "Express brief",
          desc: "Tell us the goal and audience (10 minutes).",
        },
        {
          title: "Creation",
          desc: "Script, edit, royalty-free music, format variants.",
        },
        { title: "Delivery & tweaks", desc: "We polish until it’s truly you." },
      ],
      foot: "Simple. Fast. Measurable.",
    },
    why: {
      title: "Why it works",
      body: "We don’t stop at AI-generated. Every video is finished by a human: pacing, emotional accents, motion-driving transitions. It’s innovation meets craftsmanship.",
    },
    pricing: {
      title: "Plans & pricing (CHF)",
      currency: "CHF",
      note: "Secure payment · Swiss invoice · Multi-month discount on request",
      cta: "Choose my pack",
      plans: [
        {
          name: "Starter",
          price: "190.–",
          features: [
            "1 short video (≤ 30 s)",
            "Royalty-free music",
            "Vertical format",
          ],
        },
        {
          name: "Pro",
          badge: "⭐ Recommended",
          price: "490.–",
          features: [
            "3 videos (≤ 45 s)",
            "Music + animated text",
            "Multi-network formats",
          ],
        },
        {
          name: "Premium",
          price: "890.–",
          features: [
            "5 videos (≤ 60 s)",
            "Advanced personalization",
            "Multi-platform variants",
          ],
        },
      ],
    },
    proof: {
      title: "Proof & results",
      quotes: [
        {
          text: "We doubled our Facebook ads CTR in two weeks.",
          author: "Sophie, beauty e‑commerce",
        },
        {
          text: "Fast, pro and affordable. Finally a solution for SMBs.",
          author: "Marc, founder",
        },
      ],
    },
    guarantee: {
      title: "Guarantee & peace of mind",
      items: [
        "✅ Satisfaction guaranteed: adjustments included if it doesn’t fit your image.",
        "✅ No commitment: test with one video, measure the impact.",
      ],
      cta: "Order risk‑free",
    },
    ugc: {
      title: "AI UGC — “real customers”, no shooting needed",
      body: [
        "UGC dominates social because it feels authentic.",
        "We craft AI-driven UGC that speaks like your audience.",
      ],
      benefits: [
        "Realistic avatars presenting your product as real users",
        "Scripts adapted to your market (tone, objections, arguments)",
        "Creator-style editing (TikTok / Reels)",
        "Fast variants: languages, angles, hooks, formats — perfect for A/B tests",
        "No influencer management. No shoot.",
        "Credible, ready-to-publish videos that build trust and drive purchases.",
      ],
      cta: "Get an AI UGC for my product",
      videoUrl:
        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    },
    faq: {
      title: "FAQ",
      items: [
        { q: "How long is delivery?", a: "3–7 days depending on plan." },
        {
          q: "Can you apply our brand?",
          a: "Yes: fonts, colors, tone, examples.",
        },
        { q: "Music rights?", a: "Yes, 100% royalty-free for commercial use." },
        {
          q: "If we don’t like it?",
          a: "We adjust to match the initial brief.",
        },
      ],
    },
    summary: {
      title: "In short",
      bullets: [
        "Modern, memorable videos",
        "Fast and affordable execution",
        "The right AI + human mix",
      ],
      cta: "Power up your campaigns today",
    },
  },
};

export function getDict(locale: Locale) {
  return dictionaries[locale];
}
