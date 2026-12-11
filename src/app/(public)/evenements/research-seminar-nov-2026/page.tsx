import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "Research Seminar — Sociétés à Mission en France | Société à Mission Europe",
  description:
    "Retour sur le Research Seminar du 20 novembre 2026 à Mines Paris – PSL. Résultats de recherche et questions ouvertes sur les sociétés à mission, présentés par Kevin Levillain et Blanche Segrestin.",
  alternates: {
    canonical:
      "https://societe-mission-europe.com/evenements/research-seminar-nov-2026",
  },
};

export default function ResearchSeminarPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-navy-800 text-white overflow-hidden">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/evenements/seminar-mines-paris-nov-2026.jpg"
            alt="L'équipe devant Mines Paris – PSL lors du Research Seminar"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-800 via-navy-800/70 to-navy-800/40" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <Link
                href="/evenements"
                className="inline-flex items-center gap-1.5 text-blue-200 hover:text-white text-sm transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Événements
              </Link>
              <span className="text-blue-300/50">·</span>
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600/30 rounded-full text-blue-200 text-sm font-medium">
                Événement passé
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-2 leading-tight">
              Research{" "}
              <span className="text-blue-400">Seminar</span>
            </h1>
            <p className="text-xl md:text-2xl font-semibold text-blue-200 italic mb-4">
              Sociétés à Mission en France : résultats de recherche et questions ouvertes
            </p>
            <div className="tricolor-separator w-32 mb-6" />
            <p className="text-xl text-blue-50 leading-relaxed mb-6">
              Séminaire de recherche organisé en collaboration avec la Chaire
              « Théorie de l&apos;entreprise. Modèles de gouvernance et création collective »
              de Mines Paris – PSL.
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2 text-blue-100">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                20 novembre 2026
              </div>
              <div className="flex items-center gap-2 text-blue-100">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Mines Paris – PSL, Paris
              </div>
              <div className="flex items-center gap-2 text-blue-100">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                En présentiel
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 translate-y-px z-10">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="block w-full h-auto">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Contenu */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-navy-800 mb-2">
            Résumé du séminaire
          </h2>
          <div className="tricolor-separator w-24 mb-10" />

          <div className="prose prose-lg max-w-none text-navy-700 mb-12">
            <p>
              Kevin Levillain et Blanche Segrestin ont présenté l&apos;état de leurs recherches
              sur le fonctionnement des sociétés à mission, leurs effets et les conditions
              de leur efficacité.
            </p>
            <p>
              Le séminaire a abordé quatre questions clés :
            </p>
            <ol>
              <li><strong>Qu&apos;est-ce qu&apos;une société à mission ?</strong> — Cadre légal, raison d&apos;être et objectifs statutaires</li>
              <li><strong>Comment les sociétés à mission fonctionnent-elles ?</strong> — Gouvernance, comité de mission et engagement des parties prenantes</li>
              <li><strong>Quels effets produisent-elles ?</strong> — Impacts mesurables et transformation organisationnelle</li>
              <li><strong>Quelles conditions pour leur efficacité ?</strong> — Défis, critiques et pistes d&apos;amélioration</li>
            </ol>
          </div>

          {/* 4 questions visuelles */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/evenements/seminar-4-questions.png"
            alt="Les quatre questions clés du séminaire : Defining the Mission, Controversial Activities, Status or Label, Public Policy"
            className="w-full max-w-4xl mx-auto rounded-xl shadow-sm mb-12"
          />

          {/* Participants Zoom */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/evenements/seminar-zoom-participants.webp"
            alt="Les participants du Research Seminar en visioconférence — Sarah Vandenbroucke, Blanche Segrestin, Kevin Levillain, Steen Thomsen, Florian Möslein, Stéphane Vernac, Carolina Cunha, et d'autres chercheurs européens"
            className="w-full max-w-5xl mx-auto rounded-xl shadow-md mb-16"
          />

          {/* PDF embed */}
          <h3 className="text-xl font-bold text-navy-800 mb-6">Récapitulatif du séminaire</h3>
          <div className="mb-16 rounded-xl overflow-hidden border border-navy-100 shadow-sm">
            <iframe
              src="/documents/seminar-recap-mines-paris-nov-2026.pdf"
              className="w-full"
              style={{ height: "80vh", minHeight: "600px" }}
              title="Récapitulatif du séminaire – Mines Paris, 20 novembre 2026"
            />
          </div>

          {/* LinkedIn embed */}
          <h3 className="text-xl font-bold text-navy-800 mb-6">Post LinkedIn</h3>
          <div className="mb-12 max-w-2xl">
            <iframe
              src="https://www.linkedin.com/embed/feed/update/urn:li:activity:7531292296638742529"
              className="w-full border-0 rounded-xl"
              style={{ height: "600px" }}
              title="Post LinkedIn – Research Seminar, 20 novembre 2026"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
