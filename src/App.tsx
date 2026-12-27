/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Camera,
  ChevronRight,
  Film,
  Layers,
  Mail,
  ShieldCheck,
  Users,
} from 'lucide-react';
import heroImage from './assets/images/hero_influconnect_creators_1798328295208.jpg';
import influencersImage from './assets/images/card_influencers_1798398401123.jpg';
import editoresImage from './assets/images/card_editores_1798398402454.jpg';

const FOTOGRAFOS_IMAGE = `${import.meta.env.BASE_URL}assets/aistudio/_BTS__Before_it_reaches_you__it_s_tested__refined__e430a09f.jpg`;

interface CategoryItem {
  id: string;
  title: string;
  description: string;
  examples: string;
  image: string;
  imageAlt: string;
  icon: typeof Users;
}

const CATEGORIES: CategoryItem[] = [
  {
    id: 'influencers',
    title: 'Influencers',
    description:
      'Creadores locales que presentan tu producto o marca ante audiencias reales en Instagram y TikTok.',
    examples: 'Reels · Historias · Reseñas locales',
    image: influencersImage,
    imageAlt: 'Creadora de contenido grabándose con su celular en una cafetería moderna',
    icon: Users,
  },
  {
    id: 'fotografos',
    title: 'Fotógrafos',
    description:
      'Sesiones profesionales para destacar tu negocio con imágenes listas para redes, catálogo y campañas.',
    examples: 'Producto · Gastronomía · Moda y eventos',
    image: FOTOGRAFOS_IMAGE,
    imageAlt: 'Fotógrafo en estudio encuadrando una sesión en la pantalla de su cámara profesional',
    icon: Camera,
  },
  {
    id: 'editores',
    title: 'Editores de video',
    description:
      'Edición ágil con ritmo, subtítulos y color para convertir tus grabaciones en videos que retienen.',
    examples: 'Videos cortos · Comerciales · YouTube',
    image: editoresImage,
    imageAlt: 'Editor de video trabajando en una laptop con línea de tiempo abierta',
    icon: Film,
  },
];

const INFO_HASHES = new Set(['#informacion', '#categorias', '#influencers', '#fotografos', '#editores']);

function getInitialView(): 'cover' | 'info' {
  if (typeof window !== 'undefined' && INFO_HASHES.has(window.location.hash)) {
    return 'info';
  }
  return 'cover';
}

export default function App() {
  const [view, setView] = useState<'cover' | 'info'>(getInitialView);
  const [imageError, setImageError] = useState(false);
  const [failedCardImages, setFailedCardImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const handleHashChange = () => {
      if (INFO_HASHES.has(window.location.hash)) {
        setView('info');
      } else {
        setView('cover');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openInfoSection = () => {
    setView('info');
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', '#informacion');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const openCoverSection = () => {
    setView('cover');
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', '#inicio');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  if (view === 'cover') {
    return (
      <main className="min-h-[100svh] h-[100dvh] w-full bg-[#1a1033] overflow-hidden">
        <button
          type="button"
          onClick={openInfoSection}
          aria-label="Entrar a la sección informativa de InfluConnect"
          className="group relative block w-full h-full overflow-hidden cursor-pointer border-0 p-0 text-center focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#a78bfa]"
        >
          {/* Imagen principal horizontal en pantalla completa */}
          {!imageError ? (
            <img
              src={heroImage}
              alt="Influencer grabando, fotógrafo con cámara en trípode y editora de video trabajando en un estudio moderno en Santa Cruz de la Sierra"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="absolute inset-0 w-full h-full object-cover object-[42%_38%] md:object-[50%_40%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#2e1065] via-[#4c1d95] to-[#1e1b4b]" />
          )}

          {/* Capa de contraste equilibrada para que luzca la foto y resalte la marca */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#170d2f]/35 via-[#1d103d]/45 to-[#170d2f]/60 transition-opacity duration-300 group-hover:opacity-90"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(23,13,47,0.62)_0%,rgba(23,13,47,0.18)_52%,transparent_80%)]"
          />

          {/* Marca central y señal para tocar */}
          <div className="relative z-10 h-full w-full flex flex-col items-center justify-center px-4 sm:px-6 select-none">
            <h1
              className="font-logo font-bold tracking-[0.02em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)] leading-none max-w-full"
              style={{ fontSize: 'clamp(2.15rem, 8.2vw, 5.9rem)' }}
            >
              InfluConnect
            </h1>

            <p
              className="mt-3 font-display font-medium text-white/95 tracking-wide drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)]"
              style={{ fontSize: 'clamp(1.05rem, 2.6vw, 1.75rem)' }}
            >
              Conecta y crece
            </p>

            <span className="mt-5 inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-white/90 tracking-wide transition-transform duration-200 group-hover:translate-x-1">
              <span>Toca para entrar</span>
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.2} aria-hidden="true" />
            </span>
          </div>
        </button>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#171226] flex flex-col overflow-x-clip">
      {/* Barra superior de la sección informativa */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-[#eae3f7]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-6">
          <button
            type="button"
            onClick={openCoverSection}
            className="font-logo text-lg sm:text-xl font-bold tracking-[0.015em] text-[#6d28d9] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#5b21b6] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d28d9] focus-visible:ring-offset-2 rounded-sm"
          >
            InfluConnect
          </button>

          <button
            type="button"
            onClick={openCoverSection}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5a4f73] hover:text-[#6d28d9] whitespace-nowrap shrink-0 py-2 px-2.5 rounded-lg hover:bg-[#f5f1ff] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d28d9]"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            <span>Portada</span>
          </button>
        </div>
      </header>

      <main className="flex-1">
        {/* Sección informativa compacta */}
        <section
          id="informacion"
          className="scroll-mt-16 bg-gradient-to-b from-[#f3edff] via-[#f8f5ff] to-white border-b border-[#f0eaf9]"
        >
          <div className="max-w-4xl mx-auto px-5 sm:px-8 pt-10 sm:pt-12 pb-9 sm:pb-11 text-center flex flex-col items-center">
            <p className="text-xs sm:text-[13px] font-semibold text-[#6d28d9] tracking-wide mb-2.5">
              Santa Cruz de la Sierra, Bolivia
            </p>

            <h1
              className="font-display font-extrabold tracking-[-0.025em] text-[#161028] leading-[1.08] mb-3"
              style={{
                fontSize: 'clamp(1.95rem, 3.8vw, 2.9rem)',
                textWrap: 'balance',
              }}
            >
              ¿Qué es InfluConnect?
            </h1>

            <p className="text-[15px] sm:text-lg text-[#514769] leading-relaxed max-w-xl mb-7">
              Conectamos negocios de Santa Cruz con influencers, fotógrafos y editores de video.
            </p>

            {/* Tres puntos con icono: apilados alineados en celular, en fila desde tablet/laptop */}
            <ul className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e4dbf6] bg-white/80 backdrop-blur-sm border border-[#e6ddf7] rounded-2xl mb-7 shadow-[0_6px_24px_-16px_rgba(76,29,149,0.2)]">
              <li className="px-5 md:px-4 py-3.5 text-sm font-semibold text-[#23193d]">
                <div className="w-full max-w-[210px] mx-auto md:max-w-none flex items-center justify-start md:justify-center gap-3 whitespace-nowrap">
                  <span className="w-8 h-8 rounded-lg bg-[#efe9ff] text-[#6d28d9] inline-flex items-center justify-center shrink-0">
                    <BadgeCheck className="w-[18px] h-[18px]" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span>Perfiles verificados</span>
                </div>
              </li>
              <li className="px-5 md:px-4 py-3.5 text-sm font-semibold text-[#23193d]">
                <div className="w-full max-w-[210px] mx-auto md:max-w-none flex items-center justify-start md:justify-center gap-3 whitespace-nowrap">
                  <span className="w-8 h-8 rounded-lg bg-[#efe9ff] text-[#6d28d9] inline-flex items-center justify-center shrink-0">
                    <Layers className="w-[18px] h-[18px]" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span>Avance por etapas</span>
                </div>
              </li>
              <li className="px-5 md:px-4 py-3.5 text-sm font-semibold text-[#23193d]">
                <div className="w-full max-w-[210px] mx-auto md:max-w-none flex items-center justify-start md:justify-center gap-3 whitespace-nowrap">
                  <span className="w-8 h-8 rounded-lg bg-[#efe9ff] text-[#6d28d9] inline-flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-[18px] h-[18px]" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span>Pago protegido</span>
                </div>
              </li>
            </ul>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                className="group min-h-[48px] px-7 py-2.5 rounded-xl bg-[#6d28d9] text-white text-sm sm:text-[15px] font-semibold whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2 shadow-[0_10px_24px_-10px_rgba(109,40,217,0.65)] hover:bg-[#5b21b6] active:scale-[0.98] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d28d9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f2ff]"
              >
                <span>Quiero contratar</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                className="min-h-[48px] px-7 py-2.5 rounded-xl bg-white text-[#4c1d95] border border-[#d9ccf2] text-sm sm:text-[15px] font-semibold whitespace-nowrap shrink-0 hover:bg-[#f6f2ff] hover:border-[#6d28d9]/45 active:scale-[0.98] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d28d9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f2ff]"
              >
                Quiero ofrecer mis servicios
              </button>
            </div>
          </div>
        </section>

        {/* Tres tarjetas de categorías */}
        <section
          id="categorias"
          className="scroll-mt-24 bg-white pt-9 sm:pt-11 pb-16 sm:pb-20"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-7">
              <div>
                <h2
                  className="font-display text-2xl sm:text-[1.7rem] font-extrabold tracking-tight text-[#161028]"
                  style={{ textWrap: 'balance' }}
                >
                  Encuentra el perfil que tu marca necesita
                </h2>
                <p className="text-sm sm:text-[15px] text-[#473d5e] mt-1">
                  Elige una categoría para empezar tu próximo proyecto.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-stretch">
              {CATEGORIES.map((category) => {
                const Icon = category.icon;
                const hasImageError = failedCardImages[category.id];
                return (
                  <article
                    key={category.id}
                    id={category.id}
                    className="group scroll-mt-24 h-full rounded-[20px] bg-[#fcfbff] border border-[#e7e0f5] p-3 lg:p-3.5 flex flex-col transition-all duration-300 ease-out hover:bg-white hover:-translate-y-1.5 hover:border-[#6d28d9]/35 hover:shadow-[0_18px_38px_-18px_rgba(76,29,149,0.28)]"
                  >
                    {/* Foto superior con icono sobre la esquina inferior */}
                    <div className="relative aspect-[4/3] w-full rounded-[12px] overflow-hidden bg-[#efe9ff]">
                      {!hasImageError ? (
                        <img
                          src={category.image}
                          alt={category.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedCardImages((prev) => ({
                              ...prev,
                              [category.id]: true,
                            }))
                          }
                          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#ede6ff] to-[#f6f3ff] flex items-center justify-center text-[#6d28d9]">
                          <Icon className="w-10 h-10" strokeWidth={1.6} aria-hidden="true" />
                        </div>
                      )}

                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#160f28]/35 via-transparent to-transparent pointer-events-none"
                      />

                      <span className="absolute bottom-3 left-3 z-10 w-10 h-10 rounded-xl bg-white/95 backdrop-blur-sm text-[#6d28d9] border border-[#e7e0f5]/90 shadow-[0_6px_16px_-6px_rgba(22,16,40,0.35)] inline-flex items-center justify-center transition-colors duration-200 group-hover:bg-[#6d28d9] group-hover:text-white group-hover:border-[#6d28d9]">
                        <Icon
                          className="w-5 h-5"
                          strokeWidth={1.95}
                          aria-hidden="true"
                        />
                      </span>
                    </div>

                    {/* Contenido de la tarjeta */}
                    <div className="flex-1 flex flex-col justify-between px-3 pt-5 pb-3">
                      <div>
                        <h3 className="font-display text-xl font-bold tracking-tight text-[#161028] mb-2 group-hover:text-[#6d28d9] transition-colors duration-150">
                          {category.title}
                        </h3>

                        <p className="text-[15px] leading-relaxed text-[#352c4a]">
                          {category.description}
                        </p>
                      </div>

                      <p className="mt-6 pt-4 border-t border-[#e8e1f4] text-xs font-semibold text-[#4a3f63]">
                        {category.examples}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Pie de página con contacto y redes sociales */}
      <footer className="bg-[#fcfbff] border-t border-[#eae3f7]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <span className="font-logo font-bold text-base text-[#6d28d9]">
              InfluConnect
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="mailto:influconnet@gmail.com"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#352c4a] hover:text-[#6d28d9] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d28d9] rounded-md py-1 min-h-[40px]"
            >
              <span className="w-9 h-9 sm:w-8 sm:h-8 rounded-lg bg-white border border-[#e7e0f5] text-[#6d28d9] inline-flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" strokeWidth={1.9} aria-hidden="true" />
              </span>
              <span className="break-all sm:break-normal">influconnet@gmail.com</span>
            </a>

            <span className="hidden sm:inline-block w-px h-5 bg-[#e7e0f5]" aria-hidden="true" />

            <div className="flex items-center gap-2.5 sm:gap-2">
              <a
                href="https://www.tiktok.com/@influconnet?_r=1&_t=ZS-9CaNYqrZGP1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok de InfluConnect"
                title="TikTok"
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-lg bg-white border border-[#e7e0f5] text-[#352c4a] hover:text-[#6d28d9] hover:border-[#6d28d9]/45 hover:bg-[#f5f1ff] inline-flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d28d9]"
              >
                <svg className="w-[17px] h-[17px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.86.12V9.4a6.33 6.33 0 0 0-.86-.06A6.34 6.34 0 0 0 3.14 15.7a6.34 6.34 0 0 0 10.82 4.48A6.28 6.28 0 0 0 15.82 15.7V8.78a8.24 8.24 0 0 0 4.77 1.52V6.85a4.85 4.85 0 0 1-1-.16Z" />
                </svg>
              </a>

              <a
                href="https://www.facebook.com/share/1S2WeQANj1/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook de InfluConnect"
                title="Facebook"
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-lg bg-white border border-[#e7e0f5] text-[#352c4a] hover:text-[#6d28d9] hover:border-[#6d28d9]/45 hover:bg-[#f5f1ff] inline-flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d28d9]"
              >
                <svg className="w-[17px] h-[17px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/influconnet?dmpr=bmpzbWtxNzN0M2xx"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de InfluConnect"
                title="Instagram"
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-lg bg-white border border-[#e7e0f5] text-[#352c4a] hover:text-[#6d28d9] hover:border-[#6d28d9]/45 hover:bg-[#f5f1ff] inline-flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6d28d9]"
              >
                <svg className="w-[17px] h-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
