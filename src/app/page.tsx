"use client";

import { useMemo, useState } from "react";
import {
  etiquetasAyuda,
  ofertasSenior,
  tiposAyudaOrdenados,
} from "@/data/intergenerational";
import type {
  MatchResult,
  SeniorOffer,
  StudentProfile,
  TipoAyuda,
} from "@/types/intergenerational";

const villesDisponibles = Array.from(new Set(ofertasSenior.map((o) => o.ciudad))).sort();

const profilInitial: StudentProfile = {
  nombre: "",
  edad: 23,
  paisOrigen: "",
  ciudadEstudio: "Madrid",
  presupuestoMaximo: 260,
  horasDisponibles: 12,
  habilidadesAyuda: ["compania", "compras"],
  noFumador: true,
  traeMascota: false,
  hablaEspanol: true,
};

const chiffresCles = [
  {
    valeur: "10,2 M",
    label: "Seniors de plus de 64 ans",
    detail: "20,7% de la population (Censo 2025)",
  },
  {
    valeur: "1,83 M",
    label: "Étudiants universitaires",
    detail: "Année 2024-2025 (avance)",
  },
  {
    valeur: "20%",
    label: "Solitude non désirée",
    detail: "13,5% de solitude chronique",
  },
  {
    valeur: "5,0 M",
    label: "Ménages unipersonnels",
    detail: "2,09 M avec un senior de 65+ ans",
  },
];

const piliersConfiance = [
  {
    titre: "Sélection vérifiée",
    texte: "Vérification d’identité, entretien humain et contrôle des attentes de cohabitation.",
  },
  {
    titre: "Matching assisté",
    texte: "Le matching combine compatibilité humaine, contraintes de budget, horaires et besoins réels.",
  },
  {
    titre: "Règles de vie claires",
    texte: "Charte de cohabitation, période d’essai, planning hebdomadaire et responsabilités écrites.",
  },
  {
    titre: "Médiation proactive",
    texte: "Check-ins réguliers, support en cas de friction, arbitrage rapide avant rupture.",
  },
  {
    titre: "Conformité RGPD",
    texte: "Collecte minimale des données, consentement explicite et procédure incident en moins de 72h.",
  },
  {
    titre: "Protection opérationnelle",
    texte: "Partenariats assurance RC et protocoles de sécurité sans confusion avec des soins médicaux.",
  },
];

const parcours = [
  "Demande guidée (senior/famille ou étudiant)",
  "Pré-qualification + vérification documentaire",
  "Appel de cadrage et définition des besoins",
  "Matching court-list + rencontre encadrée",
  "Période d’essai et ajustements",
  "Cohabitation suivie + médiation continue",
];

const feuilleDeRoute = [
  {
    phase: "Phase 1 — Madrid (0 à 6 mois)",
    objectif: "Pilote terrain avec mairies, associations seniors, universités et pharmacies.",
  },
  {
    phase: "Phase 2 — Industrialisation (6 à 12 mois)",
    objectif: "Standardiser les SOP, automatiser le CRM et augmenter la cadence de matching.",
  },
  {
    phase: "Phase 3 — Barcelone (12+ mois)",
    objectif: "Dupliquer le playbook validé, adapter la distribution locale et scaler les partenariats.",
  },
];

const modeleEconomique = [
  {
    titre: "Frais de matching",
    texte: "Paiement one-shot (principalement côté étudiant) pour financer onboarding et vérifications.",
  },
  {
    titre: "Abonnement support & sécurité",
    texte: "Mensualité qui finance suivi, hotline, médiation, check-ins et accompagnement opérationnel.",
  },
  {
    titre: "Services additionnels",
    texte: "Assurance RC, vérifications premium, paiement intégré et partenaires de services à domicile.",
  },
];

const faq = [
  {
    q: "Est-ce un service de soins à domicile ?",
    r: "Non. La plateforme organise une cohabitation solidaire et un accompagnement léger du quotidien, sans actes médicaux.",
  },
  {
    q: "Comment vous recrutez les seniors ?",
    r: "Par prescription de confiance: associations, mairies, services sociaux, pharmacies, centres de santé et familles aidantes.",
  },
  {
    q: "Comment réduire le risque réputationnel ?",
    r: "Avec une sélection stricte, des règles écrites, une période d’essai, des check-ins et une médiation proactive.",
  },
  {
    q: "Pourquoi commencer par Madrid ?",
    r: "Madrid concentre déjà des programmes intergénérationnels et un écosystème de prescripteurs utile pour calibrer le pilote.",
  },
];

function calculerCompatibilite(perfil: StudentProfile, oferta: SeniorOffer): MatchResult {
  let score = 38;
  const raisons: string[] = [];

  if (perfil.ciudadEstudio.toLowerCase() === oferta.ciudad.toLowerCase()) {
    score += 20;
    raisons.push("Ville d’étude et logement alignés.");
  } else {
    score -= 10;
    raisons.push("Ville différente de votre zone d’étude.");
  }

  if (oferta.precioMensual <= perfil.presupuestoMaximo) {
    score += 15;
    raisons.push(`Loyer compatible (${oferta.precioMensual} €/mois).`);
  } else {
    const ecart = oferta.precioMensual - perfil.presupuestoMaximo;
    score -= Math.min(18, Math.ceil(ecart / 10));
    raisons.push(`Dépassement de budget: +${ecart} €/mois.`);
  }

  const ratioHeures = Math.min(1, perfil.horasDisponibles / oferta.horasCompaniaSemana);
  score += Math.round(ratioHeures * 14);
  if (ratioHeures >= 1) {
    raisons.push("Disponibilité hebdomadaire suffisante.");
  } else {
    raisons.push("Disponibilité partielle sur les heures demandées.");
  }

  const besoinsCouverts = oferta.necesidades.filter((need) => perfil.habilidadesAyuda.includes(need));
  const ratioAide = besoinsCouverts.length / oferta.necesidades.length;
  score += Math.round(ratioAide * 18);

  if (besoinsCouverts.length > 0) {
    raisons.push(
      `Aides communes: ${besoinsCouverts.map((item) => etiquetasAyuda[item]).join(", ")}.`
    );
  } else {
    raisons.push("Peu de recouvrement sur les aides demandées.");
  }

  if (perfil.noFumador && oferta.fuma) {
    score -= 12;
    raisons.push("Point d’attention: environnement fumeur.");
  } else if (perfil.noFumador && !oferta.fuma) {
    score += 6;
    raisons.push("Cadre de vie non-fumeur.");
  }

  if (perfil.traeMascota && !oferta.admiteMascotas) {
    score -= 9;
    raisons.push("Les animaux ne sont pas autorisés.");
  } else if (perfil.traeMascota && oferta.admiteMascotas) {
    score += 4;
    raisons.push("Animaux acceptés dans le logement.");
  }

  if (perfil.hablaEspanol) {
    score += 6;
    raisons.push("Communication fluide en espagnol.");
  }

  score = Math.max(0, Math.min(100, Math.round(score)));

  return { oferta, score, razones: raisons };
}

function classesScore(score: number): string {
  if (score >= 80) return "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200";
  if (score >= 60) return "bg-amber-100 text-amber-700 ring-1 ring-amber-200";
  return "bg-rose-100 text-rose-700 ring-1 ring-rose-200";
}

function largeurProgression(score: number): string {
  if (score >= 85) return "w-[85%]";
  if (score >= 70) return "w-[70%]";
  if (score >= 55) return "w-[55%]";
  if (score >= 35) return "w-[35%]";
  return "w-[20%]";
}

export default function HomePage() {
  const [profil, setProfil] = useState<StudentProfile>(profilInitial);
  const [villeFiltre, setVilleFiltre] = useState<string>("toutes");
  const [prixMaxFiltre, setPrixMaxFiltre] = useState<number>(280);
  const [aideFiltre, setAideFiltre] = useState<TipoAyuda | "toutes">("toutes");
  const [uniquementAccessible, setUniquementAccessible] = useState(false);

  const offresFiltrees = useMemo(() => {
    return ofertasSenior.filter((offer) => {
      const villeOK = villeFiltre === "toutes" || offer.ciudad === villeFiltre;
      const prixOK = offer.precioMensual <= prixMaxFiltre;
      const aideOK = aideFiltre === "toutes" || offer.necesidades.includes(aideFiltre);
      const accesOK = !uniquementAccessible || offer.accesible;
      return villeOK && prixOK && aideOK && accesOK;
    });
  }, [villeFiltre, prixMaxFiltre, aideFiltre, uniquementAccessible]);

  const meilleursMatchs = useMemo(() => {
    return offresFiltrees
      .map((offer) => calculerCompatibilite(profil, offer))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }, [profil, offresFiltrees]);

  const toggleAide = (type: TipoAyuda) => {
    setProfil((prev) => {
      const active = prev.habilidadesAyuda.includes(type);
      return {
        ...prev,
        habilidadesAyuda: active
          ? prev.habilidadesAyuda.filter((item) => item !== type)
          : [...prev.habilidadesAyuda, type],
      };
    });
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 text-xs text-slate-600 md:px-8 md:text-sm">
          <p className="font-medium">Plateforme de cohabitation intergénérationnelle en Espagne</p>
          <p className="hidden md:block">Pilote recommandé: Madrid → Barcelone</p>
        </div>
      </div>

      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-32 -top-28 h-72 w-72 rounded-full bg-blue-100 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-violet-100 blur-3xl" />

        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
          <div>
            <span className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-blue-700">
              Service de confiance, pas un simple site d’annonces
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight text-slate-900 md:text-6xl">
              Matcher des étudiants internationaux avec des seniors qui vivent seuls
            </h1>
            <p className="mt-5 max-w-2xl text-base text-slate-600 md:text-lg">
              Une solution gagnant-gagnant: un loyer symbolique pour les étudiants, une présence
              rassurante pour les seniors, et un cadre opérationnel sécurisé pour les familles et les
              institutions.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#demo"
                className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
              >
                Voir le matching en action
              </a>
              <a
                href="#confiance"
                className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
              >
                Découvrir le dispositif sécurité
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-2 text-sm">
              <span className="rounded-full bg-white px-3 py-1 ring-1 ring-slate-200">✅ Vérification d’identité</span>
              <span className="rounded-full bg-white px-3 py-1 ring-1 ring-slate-200">🤝 Période d’essai encadrée</span>
              <span className="rounded-full bg-white px-3 py-1 ring-1 ring-slate-200">📞 Médiation continue</span>
              <span className="rounded-full bg-white px-3 py-1 ring-1 ring-slate-200">🛡️ Conformité RGPD</span>
            </div>
          </div>

          <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-500">
              Pourquoi maintenant
            </p>
            <ul className="mt-5 space-y-4 text-sm text-slate-700">
              <li className="rounded-2xl bg-slate-50 p-4">
                Le vieillissement démographique accélère la demande de présence quotidienne non
                médicalisée.
              </li>
              <li className="rounded-2xl bg-slate-50 p-4">
                La pression des loyers en grandes villes rend la chambre intergénérationnelle très
                attractive pour les étudiants internationaux.
              </li>
              <li className="rounded-2xl bg-slate-50 p-4">
                Les programmes institutionnels existants prouvent le besoin, mais la digitalisation
                opérationnelle reste incomplète.
              </li>
            </ul>
            <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
              <p className="font-semibold">Positionnement recommandé</p>
              <p className="mt-1">Ops-first, sécurité forte et distribution locale par prescripteurs de confiance.</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-4 md:px-8">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {chiffresCles.map((item) => (
            <article
              key={item.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-3xl font-bold text-slate-900">{item.valeur}</p>
              <p className="mt-2 font-semibold text-slate-800">{item.label}</p>
              <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="solution" className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-500">Proposition de valeur</p>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">Une place de marché pilotée comme un service</h2>
          </div>
          <p className="max-w-xl text-sm text-slate-600 md:text-base">
            Le différenciateur ne vient pas seulement de la technologie, mais de la qualité du cadre
            opérationnel: qualification, médiation, conformité, et accompagnement terrain.
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-600">Pour les étudiants</p>
            <h3 className="mt-3 text-2xl font-bold">Accéder à un logement abordable et humain</h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-700">
              <li>• Loyer symbolique, souvent en dessous des niveaux de marché des grandes villes.</li>
              <li>• Intégration locale plus rapide grâce à une cohabitation accompagnée.</li>
              <li>• Cadre clair des engagements (temps de présence, tâches légères, règles de vie).</li>
            </ul>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-violet-600">Pour les seniors & familles</p>
            <h3 className="mt-3 text-2xl font-bold">Réduire l’isolement sans médicaliser la relation</h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-700">
              <li>• Présence régulière et soutien du quotidien (compagnie, courses, démarches simples).</li>
              <li>• Plus de sérénité pour les proches aidants avec check-ins et médiation en continu.</li>
              <li>• Respect du périmètre légal: cohabitation/compagnie, sans actes de soins.</li>
            </ul>
          </article>
        </div>
      </section>

      <section id="confiance" className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-500">Pilier stratégique</p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">Le trust layer qui sécurise la croissance</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {piliersConfiance.map((item) => (
              <article key={item.titre} className="rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-200">
                <h3 className="font-semibold text-slate-900">{item.titre}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.texte}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-500">Parcours opérationnel</p>
            <h2 className="mt-2 text-3xl font-bold">De la demande à la cohabitation suivie</h2>
            <ol className="mt-6 space-y-3 text-sm text-slate-700">
              {parcours.map((etape, index) => (
                <li key={etape} className="flex items-start gap-3 rounded-xl bg-slate-50 p-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
                    {index + 1}
                  </span>
                  <span>{etape}</span>
                </li>
              ))}
            </ol>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-500">Go-to-market villes</p>
            <h2 className="mt-2 text-3xl font-bold">Plan Madrid → Barcelone</h2>
            <div className="mt-6 space-y-3">
              {feuilleDeRoute.map((item) => (
                <div key={item.phase} className="rounded-2xl bg-slate-50 p-4">
                  <p className="font-semibold text-slate-900">{item.phase}</p>
                  <p className="mt-1 text-sm text-slate-600">{item.objectif}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-2xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
              KPI à suivre: délai de matching, ruptures &lt; 30 jours, incidents / 100 cohabitations,
              satisfaction senior et étudiant.
            </div>
          </article>
        </div>
      </section>

      <section id="demo" className="border-y border-slate-200 bg-slate-100/80">
        <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-500">Prototype produit</p>
              <h2 className="mt-2 text-3xl font-bold md:text-4xl">Démo de matching assisté</h2>
            </div>
            <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 ring-1 ring-slate-200">
              {offresFiltrees.length} offres disponibles
            </span>
          </div>

          <div className="mt-8 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              <h3 className="text-2xl font-bold">1) Profil étudiant</h3>
              <p className="mt-2 text-sm text-slate-600">
                Ajustez le profil pour tester différents scénarios de matching et calibrer le service.
              </p>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <label className="space-y-1">
                  <span className="text-sm font-medium">Nom</span>
                  <input
                    value={profil.nombre}
                    onChange={(e) => setProfil((prev) => ({ ...prev, nombre: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2"
                    placeholder="Ex: Lina Bensalem"
                  />
                </label>

                <label className="space-y-1">
                  <span className="text-sm font-medium">Âge</span>
                  <input
                    type="number"
                    min={18}
                    max={40}
                    value={profil.edad}
                    onChange={(e) =>
                      setProfil((prev) => ({ ...prev, edad: Number(e.target.value) || prev.edad }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2"
                  />
                </label>

                <label className="space-y-1">
                  <span className="text-sm font-medium">Pays d’origine</span>
                  <input
                    value={profil.paisOrigen}
                    onChange={(e) => setProfil((prev) => ({ ...prev, paisOrigen: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2"
                    placeholder="Ex: Maroc"
                  />
                </label>

                <label className="space-y-1">
                  <span className="text-sm font-medium">Ville d’étude</span>
                  <select
                    value={profil.ciudadEstudio}
                    onChange={(e) => setProfil((prev) => ({ ...prev, ciudadEstudio: e.target.value }))}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2"
                  >
                    {villesDisponibles.map((ville) => (
                      <option key={ville} value={ville}>
                        {ville}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1">
                  <span className="text-sm font-medium">Budget max (€ / mois)</span>
                  <input
                    type="number"
                    min={100}
                    max={500}
                    value={profil.presupuestoMaximo}
                    onChange={(e) =>
                      setProfil((prev) => ({
                        ...prev,
                        presupuestoMaximo: Number(e.target.value) || prev.presupuestoMaximo,
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2"
                  />
                </label>

                <label className="space-y-1">
                  <span className="text-sm font-medium">Disponibilité (heures/semaine)</span>
                  <input
                    type="number"
                    min={2}
                    max={35}
                    value={profil.horasDisponibles}
                    onChange={(e) =>
                      setProfil((prev) => ({
                        ...prev,
                        horasDisponibles: Number(e.target.value) || prev.horasDisponibles,
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2"
                  />
                </label>
              </div>

              <div className="mt-6">
                <p className="text-sm font-semibold uppercase tracking-[0.08em] text-slate-500">
                  Aides que vous pouvez offrir
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {tiposAyudaOrdenados.map((type) => {
                    const active = profil.habilidadesAyuda.includes(type);
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => toggleAide(type)}
                        className={`rounded-xl border px-3 py-2 text-left text-sm transition ${
                          active
                            ? "border-slate-900 bg-slate-900 text-white"
                            : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {etiquetasAyuda[type]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 grid gap-3 md:grid-cols-3">
                <label className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm">
                  <input
                    type="checkbox"
                    checked={profil.noFumador}
                    onChange={(e) => setProfil((prev) => ({ ...prev, noFumador: e.target.checked }))}
                  />
                  Non-fumeur
                </label>
                <label className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm">
                  <input
                    type="checkbox"
                    checked={profil.traeMascota}
                    onChange={(e) =>
                      setProfil((prev) => ({ ...prev, traeMascota: e.target.checked }))
                    }
                  />
                  Animal de compagnie
                </label>
                <label className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm">
                  <input
                    type="checkbox"
                    checked={profil.hablaEspanol}
                    onChange={(e) =>
                      setProfil((prev) => ({ ...prev, hablaEspanol: e.target.checked }))
                    }
                  />
                  Espagnol parlé
                </label>
              </div>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              <h3 className="text-2xl font-bold">2) Top compatibilités</h3>
              <p className="mt-2 text-sm text-slate-600">
                Le score est basé sur ville, budget, disponibilité, besoins couverts et règles de vie.
              </p>

              <div className="mt-5 space-y-4">
                {meilleursMatchs.length === 0 ? (
                  <p className="rounded-xl bg-slate-100 p-4 text-sm text-slate-600">
                    Aucun résultat avec ce filtre. Essayez d’élargir le budget ou la ville.
                  </p>
                ) : (
                  meilleursMatchs.map((resultat) => (
                    <article key={resultat.oferta.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="font-semibold text-slate-900">{resultat.oferta.nombreSenior}</h4>
                          <p className="text-sm text-slate-600">
                            {resultat.oferta.ciudad} · {resultat.oferta.barrio} · {resultat.oferta.edad} ans
                          </p>
                        </div>
                        <span className={`rounded-full px-3 py-1 text-xs font-bold ${classesScore(resultat.score)}`}>
                          {resultat.score}%
                        </span>
                      </div>

                      <div className="mt-3 h-2 w-full rounded-full bg-slate-200">
                        <div
                          className={`h-2 rounded-full bg-slate-900 transition-all ${largeurProgression(
                            resultat.score
                          )}`}
                        />
                      </div>

                      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">
                        {resultat.razones.slice(0, 3).map((raison) => (
                          <li key={raison}>{raison}</li>
                        ))}
                      </ul>
                    </article>
                  ))
                )}
              </div>

              <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
                <p className="font-semibold">Recommandation MVP</p>
                <p className="mt-1">
                  Commencer avec un matching assisté par opérateur (backoffice + CRM) avant
                  d’automatiser totalement le scoring.
                </p>
              </div>
            </article>
          </div>

          <article className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3 className="text-2xl font-bold">3) Offres de cohabitation</h3>
                <p className="mt-1 text-sm text-slate-600">Filtrer les offres pour simuler un environnement réel de lancement.</p>
              </div>
              <span className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
                {offresFiltrees.length} offres actives
              </span>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-4">
              <label className="space-y-1">
                <span className="text-sm font-medium">Ville</span>
                <select
                  value={villeFiltre}
                  onChange={(e) => setVilleFiltre(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                >
                  <option value="toutes">Toutes</option>
                  {villesDisponibles.map((ville) => (
                    <option key={ville} value={ville}>
                      {ville}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1">
                <span className="text-sm font-medium">Prix max ({prixMaxFiltre} €)</span>
                <input
                  type="range"
                  min={120}
                  max={320}
                  step={10}
                  value={prixMaxFiltre}
                  onChange={(e) => setPrixMaxFiltre(Number(e.target.value))}
                  className="w-full"
                />
              </label>

              <label className="space-y-1">
                <span className="text-sm font-medium">Besoin principal</span>
                <select
                  value={aideFiltre}
                  onChange={(e) => setAideFiltre(e.target.value as TipoAyuda | "toutes")}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                >
                  <option value="toutes">Tous</option>
                  {tiposAyudaOrdenados.map((type) => (
                    <option key={type} value={type}>
                      {etiquetasAyuda[type]}
                    </option>
                  ))}
                </select>
              </label>

              <label className="mt-6 flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm md:mt-0">
                <input
                  type="checkbox"
                  checked={uniquementAccessible}
                  onChange={(e) => setUniquementAccessible(e.target.checked)}
                />
                Uniquement accessibles
              </label>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {offresFiltrees.map((offre) => {
                const score = calculerCompatibilite(profil, offre).score;

                return (
                  <article key={offre.id} className="rounded-2xl border border-slate-200 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-lg font-semibold text-slate-900">{offre.nombreSenior}</h4>
                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${classesScore(score)}`}>
                        {score}%
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-slate-600">
                      {offre.ciudad} · {offre.barrio} · {offre.edad} ans
                    </p>
                    <p className="mt-3 text-sm text-slate-700">{offre.descripcion}</p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {offre.necesidades.map((type) => (
                        <span
                          key={type}
                          className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                        >
                          {etiquetasAyuda[type]}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 space-y-1 text-sm text-slate-600">
                      <p>
                        <span className="font-semibold text-slate-800">Loyer:</span> {offre.precioMensual} €/mois
                      </p>
                      <p>
                        <span className="font-semibold text-slate-800">Présence demandée:</span>{" "}
                        {offre.horasCompaniaSemana} h/semaine
                      </p>
                      <p>
                        <span className="font-semibold text-slate-800">Logement:</span> {offre.tipoVivienda}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </article>
        </div>
      </section>

      <section id="business" className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <article>
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-500">Business model</p>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">Monétiser la qualité du service, pas seulement la mise en relation</h2>

            <div className="mt-6 space-y-3">
              {modeleEconomique.map((item) => (
                <div key={item.titre} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <p className="font-semibold text-slate-900">{item.titre}</p>
                  <p className="mt-1 text-sm text-slate-600">{item.texte}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-slate-900 p-6 text-slate-100 shadow-sm md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-300">Pilotage financier</p>
            <h3 className="mt-2 text-2xl font-bold">Scénarios 5 ans (P&L, cashflow, bilan)</h3>
            <p className="mt-3 text-sm text-slate-300">
              Le plan prévoit 3 scénarios (pessimiste, réaliste, optimiste) avec sensibilité CAC/LTV,
              durée moyenne de cohabitation et taux d’acceptation.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/20 bg-white/5 p-3 text-sm">
                <p className="font-semibold">Hypothèses à calibrer</p>
                <p className="mt-1 text-slate-300">60–90 jours de pilote terrain + questionnaires convertis.</p>
              </div>
              <div className="rounded-xl border border-white/20 bg-white/5 p-3 text-sm">
                <p className="font-semibold">North Star KPI</p>
                <p className="mt-1 text-slate-300">Taux de cohabitations stables &gt; 3 mois.</p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="faq" className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-500">FAQ stratégique</p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">Questions clés avant lancement</h2>

          <div className="mt-6 space-y-3">
            {faq.map((item) => (
              <details key={item.q} className="group rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <summary className="cursor-pointer list-none font-semibold text-slate-900">
                  <span className="flex items-center justify-between gap-3">
                    {item.q}
                    <span className="text-slate-500 transition group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-3 text-sm text-slate-600">{item.r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-slate-900 to-slate-700 px-6 py-10 text-white shadow-xl md:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-300">Prêt pour le lancement</p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">Construisons le pilote Madrid en 180 jours</h2>
          <p className="mt-3 max-w-3xl text-sm text-slate-200 md:text-base">
            Cette maquette est alignée avec votre dossier pro: acquisition seniors par prescription,
            matching assisté, conformité légale et montée en charge progressive vers Barcelone.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#demo"
              className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              Tester le parcours utilisateur
            </a>
            <a
              href="#business"
              className="rounded-xl border border-white/40 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Voir le modèle économique
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between md:px-8">
          <p>© {new Date().getFullYear()} Cohabita España — Convivencia intergénérationnelle sécurisée.</p>
          <p>Données sources: INE, statistiques universitaires officielles, SERPAVI, AEPD.</p>
        </div>
      </footer>
    </main>
  );
}
