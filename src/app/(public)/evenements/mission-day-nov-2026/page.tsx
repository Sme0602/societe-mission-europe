import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "Mission Day 2026 — Le temps des choix | Société à Mission Europe",
  description:
    "Retour sur le Mission Day 2026, 3e Congrès des entreprises à mission au Beffroi de Montrouge. Interventions de Sarah Vandenbroucke, Alix Vanmeervenne et Xavier Bertrand.",
  alternates: {
    canonical:
      "https://societe-mission-europe.com/evenements/mission-day-nov-2026",
  },
};

export default function MissionDayPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-navy-800 text-white overflow-hidden">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/evenements/mission-day-emery-sarah.jpg"
            alt="Emery Jacquillat et Sarah Vandenbroucke au Mission Day"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-800 via-navy-800/70 to-navy-800/40" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <Link
                href="/evenements"
                className="inline-flex items-center gap-1.5 text-orange-200 hover:text-white text-sm transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Événements
              </Link>
              <span className="text-orange-300/50">·</span>
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-orange-600/30 rounded-full text-orange-200 text-sm font-medium">
                Événement passé
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-2 leading-tight">
              Mission Day{" "}
              <span className="text-orange-400">2026</span>
            </h1>
            <p className="text-xl md:text-2xl font-semibold text-orange-200 italic mb-4">
              Le temps des choix
            </p>
            <div className="tricolor-separator w-32 mb-6" />
            <p className="text-xl text-orange-50 leading-relaxed mb-6">
              Le 3 novembre 2026, l&apos;équipe Société à Mission Europe est intervenue
              lors du 3e Congrès des entreprises à mission, organisé par la Communauté
              des entreprises à mission au Beffroi de Montrouge.
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2 text-orange-100">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                3 novembre 2026
              </div>
              <div className="flex items-center gap-2 text-orange-100">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Beffroi de Montrouge
              </div>
              <div className="flex items-center gap-2 text-orange-100">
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

      {/* Nos interventions */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-navy-800 mb-2">
            Nos interventions
          </h2>
          <div className="tricolor-separator w-24 mb-10" />

          <div className="prose prose-lg max-w-none text-navy-700 mb-12">
            <p>
              Sarah Vandenbroucke a présenté un état des lieux de l&apos;entreprise à mission en Europe
              dans le panel <strong>« L&apos;Europe, premier continent à mission ? »</strong>, montrant
              comment un même mouvement se dessine derrière la diversité des termes et cadres juridiques nationaux.
            </p>
            <p>
              Alix Vanmeervenne a partagé la conviction d&apos;une génération qui veut intégrer la mission
              à toutes les formations, « car pour changer l&apos;entreprise de demain, il faut former
              autrement celles et ceux qui la font vivre aujourd&apos;hui ».
            </p>
            <p>
              Xavier Bertrand, président de la Région Hauts-de-France, a expliqué pourquoi il a choisi
              de soutenir notre projet : parce qu&apos;il croit aux entreprises qui « donnent un sens aux choses ».
            </p>
          </div>

          {/* Panel Europe */}
          <div className="mb-12">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/evenements/mission-day-panel-europe.jpg"
              alt="Panel « L'Europe, premier continent à mission ? » au Mission Day"
              className="w-full rounded-xl shadow-md mb-3"
            />
            <p className="text-sm text-navy-500 text-center italic">
              Panel « L&apos;Europe, premier continent à mission ? »
            </p>
          </div>

          {/* Photo Emery & Sarah */}
          <div className="mb-12 max-w-2xl mx-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/evenements/mission-day-emery-sarah.jpg"
              alt="Emery Jacquillat et Sarah Vandenbroucke au Mission Day"
              className="w-full rounded-xl shadow-md mb-3"
            />
            <p className="text-sm text-navy-500 text-center italic">
              Emery Jacquillat et Sarah Vandenbroucke
            </p>
          </div>

          {/* Vidéos */}
          <h3 className="text-xl font-bold text-navy-800 mb-6">Vidéos</h3>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <video
                controls
                preload="metadata"
                className="w-full rounded-xl shadow-md"
              >
                <source src="/videos/mission-day-sarah-alix.mp4" type="video/mp4" />
              </video>
              <p className="text-sm text-navy-500 mt-3 text-center italic">
                Interventions de Sarah &amp; Alix
              </p>
            </div>
            <div>
              <video
                controls
                preload="metadata"
                className="w-full rounded-xl shadow-md"
              >
                <source src="/videos/mission-day-xavier-bertrand.mp4" type="video/mp4" />
              </video>
              <p className="text-sm text-navy-500 mt-3 text-center italic">
                Xavier Bertrand soutient le projet
              </p>
            </div>
          </div>

          {/* Lien programme officiel */}
          <div className="flex flex-wrap gap-4">
            <a
              href="https://entreprisesamission.org/agenda/3eme-congres-des-entreprises-a-mission-mission-day-le-temps-des-choix/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-orange-500 text-white font-semibold text-sm rounded-lg hover:bg-orange-600 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Programme officiel du Mission Day
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
