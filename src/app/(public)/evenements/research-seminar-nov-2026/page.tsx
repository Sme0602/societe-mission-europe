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

      {/* Photo de groupe */}
      <section className="bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/evenements/seminar-mines-paris-nov-2026.jpg"
            alt="L'équipe devant Mines Paris – PSL lors du Research Seminar, 20 novembre 2026"
            className="w-full rounded-xl shadow-md"
          />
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

          {/* Documents */}
          <h3 className="text-xl font-bold text-navy-800 mb-6">Documents</h3>
          <div className="flex flex-wrap gap-4 mb-12">
            <a
              href="/documents/seminar-recap-mines-paris-nov-2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-navy-800 text-white font-semibold text-sm rounded-lg hover:bg-navy-900 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Récapitulatif du séminaire (PDF)
            </a>
            <a
              href="/documents/invitation-seminar-20-nov-2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 border border-navy-200 text-navy-700 font-semibold text-sm rounded-lg hover:bg-navy-50 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Invitation (PDF)
            </a>
            <a
              href="https://www.linkedin.com/posts/soci%C3%A9t%C3%A9-%C3%A0-mission-europe_last-friday-the-european-research-group-activity-7531292296638742529-ZNZA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#0A66C2] text-white font-semibold text-sm rounded-lg hover:bg-[#004182] transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              Voir le post LinkedIn
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
