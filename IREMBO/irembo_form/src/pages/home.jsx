import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const topLinks = [
  { label: 'Ahatangirwa ubufasha', kind: 'help', to: '/support/documents' },
  { label: 'Iyandikishe', kind: 'user', to: '/register' },
  { label: 'Kwinjira', kind: 'login', to: '/login' },
];

const featuredCards = [
  {
    title: "Icyemezo cy'ivuka",
    text: 'Saba no kubona icyemezo cyavukiye mu Rwanda mu buryo bworoshye.',
  },
  {
    title: 'Mituweli',
    text: 'Shyurira umuryango wawe no gukurikirana amakuru ajyanye n ubwishingizi.',
  },
  {
    title: "Icyemezo cy'izinga ry'umuryango",
    text: 'Reba ibisabwa no gutangira dosiye yawe ukoresheje IremboGov.',
  },
];

const categoryColumns = [
  {
    title: 'Umuryango',
    items: ["Icyemezo cy'ivuka", "Icyemezo cy'uko umuntu yashyingiwe", "Icyemezo cy'urupfu", "Icyemezo cy'uko umuntu ari ingaragu"],
  },
  {
    title: 'Ubutaka',
    items: ["Icyemezo cy'izungura", 'Kwemeza amasezerano', 'Kureba amakuru y ubutaka', 'Gusaba kopi y ibyangombwa'],
  },
  {
    title: 'Ubuzima',
    items: ['Mituweli', 'Ubwisungane mu kwivuza', 'Serivisi z ubufasha', 'Kwishyura no gukurikirana dosiye'],
  },
];

const footerSocials = ['X', 'ig', 'f', 'in'];

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 4.2a4.5 4.5 0 0 0-4.5 4.5V11L6 14h12l-1.5-3V8.7A4.5 4.5 0 0 0 12 4.2Z" />
      <path d="M10.4 17.1a2 2 0 0 0 3.2 0" />
    </svg>
  );
}

function TopIcon({ kind }) {
  if (kind === 'help') {
    return (
      <svg viewBox="0 0 24 24" className="h-[15px] w-[15px]" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <path d="M9.4 9.3a2.8 2.8 0 1 1 4.7 2.1c-.8.7-1.6 1.2-1.6 2.5" />
        <circle cx="12" cy="17.1" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (kind === 'user') {
    return (
      <svg viewBox="0 0 24 24" className="h-[15px] w-[15px]" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="10" cy="9" r="3.2" />
        <path d="M4.8 18a5.8 5.8 0 0 1 10.4 0" />
        <path d="M18.6 7.3v5.2" />
        <path d="M16 9.9h5.2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-[15px] w-[15px]" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m10 7 5 5-5 5" />
      <path d="M15 12H5" />
      <path d="M19 5v14" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[15px] w-[15px]" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.8 2.5 4.2 5.5 4.2 9S14.8 18.5 12 21c-2.8-2.5-4.2-5.5-4.2-9S9.2 5.5 12 3Z" />
    </svg>
  );
}

function SearchIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="6" />
      <path d="m19 19-4.3-4.3" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M6 14 14 6" />
      <path d="M8 6h6v6" />
    </svg>
  );
}

function ServiceIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <rect x="4" y="5" width="16" height="14" rx="3" />
      <path d="M8 10h8" />
      <path d="M8 14h5" />
    </svg>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  function handleSearchSubmit(event) {
    event.preventDefault();

    const trimmed = searchTerm.trim();
    if (trimmed) {
      navigate(`/services?search=${encodeURIComponent(trimmed)}`);
      return;
    }

    navigate('/services');
  }

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-[#1f2937]">
      <div className="bg-[#ffc82e]">
        <div className="mx-auto flex h-[56px] max-w-[1366px] items-center justify-center gap-3 px-4 text-center text-[15px] text-[#202736]">
          <span className="text-[#0098ff]">
            <BellIcon />
          </span>
          <p className="m-0">
            <span className="font-semibold">Igishya!</span> Umwaka wa mituweli 2026/2027 watangiye. Ishyurira umuryango wawe{' '}
            <span className="font-semibold">hano</span>
          </p>
        </div>
      </div>

      <header className="bg-[#005fc9] text-white shadow-[0_2px_8px_rgba(0,0,0,0.18)]">
        <div className="mx-auto flex h-[64px] max-w-[1366px] items-center justify-between px-[118px] max-[1100px]:px-6 max-[900px]:h-auto max-[900px]:flex-col max-[900px]:items-start max-[900px]:gap-4 max-[900px]:py-4">
          <Link to="/" className="text-[27px] font-light tracking-[-0.04em]">
            <span className="font-semibold tracking-[-0.06em]">irembo</span>
            <span className="ml-1">Gov</span>
          </Link>

          <div className="flex items-center gap-10 text-[14px] max-[900px]:flex-wrap max-[900px]:gap-5">
            {topLinks.map((item) => (
              <Link key={item.label} to={item.to} className="flex items-center gap-2 whitespace-nowrap text-white/95">
                <TopIcon kind={item.kind} />
                <span>{item.label}</span>
              </Link>
            ))}

            <Link to="/support/documents" className="flex items-center gap-2 rounded-md bg-[#1975d9] px-4 py-[10px] text-white">
              <SearchIcon className="h-4 w-4" />
              <span>Shaka dosiye</span>
            </Link>

            <button type="button" className="flex items-center gap-2 whitespace-nowrap text-white/95">
              <span className="flex h-[24px] w-[24px] items-center justify-center rounded-full border border-white/70">
                <GlobeIcon />
              </span>
              <span>Kinyarwanda</span>
              <svg viewBox="0 0 20 20" className="h-[12px] w-[12px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="m4.8 7 5.2 5.2L15.2 7" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden bg-[#0b7fdf] text-white">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute right-[182px] top-[125px] h-[76px] w-[172px] rotate-[-30deg] rounded-[999px] bg-white/8" />
            <div className="absolute right-[-86px] top-[118px] h-[288px] w-[288px] rounded-full border-[42px] border-white/8" />
          </div>

          <div className="relative mx-auto max-w-[1366px] px-[118px] pb-[64px] pt-[34px] max-[1100px]:px-6">
            <div className="mx-auto max-w-[880px] text-center">
              <h1 className="text-[34px] font-semibold tracking-[-0.03em] md:text-[50px]">Murakaza neza</h1>
              <p className="mx-auto mt-3 max-w-[760px] text-[16px] leading-7 text-white/92">
                Kubona serivisi za leta, gukurikirana dosiye no kwiyandikisha bikorwa mu buryo bworoshye kuri IremboGov. 
              </p>

              <div className="mx-auto mt-6 max-w-[708px]"> 
                <form
                  onSubmit={handleSearchSubmit}
                  className="flex items-center gap-3 rounded-[10px] bg-white px-4 py-[13px] shadow-[0_4px_12px_rgba(0,0,0,0.14)] max-[700px]:flex-col"
                >
                  <SearchIcon className="h-5 w-5 text-slate-300" />
                  <input
                    type="search"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder="Gushakisha serivisi"
                    className="w-full border-none bg-transparent text-[15px] text-slate-700 outline-none placeholder:text-slate-400"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-[#005fc9] px-5 py-2 text-[14px] font-semibold text-white transition hover:bg-[#0354b1] max-[700px]:w-full"
                  >
                    Shaka
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto -mt-7 max-w-[1366px] px-[118px] max-[1100px]:px-6">
          <div className="grid gap-5 md:grid-cols-3">
            {featuredCards.map((card) => (
              <article
                key={card.title}
                className="rounded-[16px] border border-[#dbe7f5] bg-white p-6 shadow-[0_12px_28px_rgba(15,23,42,0.08)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eef6ff] text-[#005fc9]">
                  <ServiceIcon />
                </div>
                <h2 className="mt-4 text-[18px] font-semibold text-[#10213f]">{card.title}</h2>
                <p className="mt-2 text-[14px] leading-6 text-[#5f748f]">{card.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1366px] px-[118px] pb-16 pt-10 max-[1100px]:px-6">
          <div className="rounded-[12px] bg-[#eef6ff] px-5 py-5">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#708bab]">Amakuru mashya</p>
                <h3 className="mt-2 text-[21px] font-semibold text-[#0f2747]">Serivisi ziboneka ku rubuga IremboGov</h3>
                <p className="mt-2 max-w-[780px] text-[15px] leading-7 text-[#35506e]">
                  Sura urubuga rwavuguruwe hashingiwe ku bitekerezo by abakoresha. Twashyize imbere uburyo bworoshye bwo
                  gushaka serivisi, gukurikirana dosiye no kubona amakuru yingenzi.
                </p>
              </div>

              <Link
                to="/register"
                className="inline-flex min-w-[128px] items-center justify-center gap-2 rounded-[14px] bg-gradient-to-r from-[#1f95ec] to-[#005fc9] px-8 py-3 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(0,95,201,0.2)]"
              >
                Fungura
                <ArrowIcon />
              </Link>
            </div>
          </div>

          <div className="mt-8">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-[22px] font-semibold text-[#16365c]">Umuryango</h3>
              <Link to="/services" className="text-[14px] font-semibold text-[#005fc9]">
                Reba zose
              </Link>
            </div>

            <div className="mt-7 grid gap-y-5 rounded-[12px] border border-[#e5edf6] bg-white py-7 md:grid-cols-3">
              {categoryColumns.map((column, index) => (
                <div
                  key={column.title}
                  className={`px-6 text-[15px] text-[#1f2a37] ${
                    index !== 0 ? 'md:border-l md:border-[#d8e6f3]' : ''
                  }`}
                >
                  <p className="mb-4 text-[16px] font-semibold text-[#16365c]">{column.title}</p>
                  <div className="space-y-[14px]">
                    {column.items.map((item) => (
                      <p key={item} className="m-0 leading-6">
                        {item}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white pb-6">
        <div className="mx-auto flex max-w-[1366px] flex-wrap items-center justify-between gap-4 px-[118px] text-[14px] text-[#111827] max-[1100px]:px-6">
          <p>Uburenganzira bw'Irembo 2026 burabuharizwa</p>

          <div className="flex flex-wrap items-center gap-4 text-[#2b46ff]">
            <button type="button" className="flex items-center gap-2 font-semibold">
              <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-current text-[13px]">?</span>
              <span>Ahatangirwa ubufasha</span>
            </button>
            <button type="button" className="flex items-center gap-2 font-semibold">
              <span className="text-[18px]">O</span>
              <span>Sura IremboPlus</span>
              <ArrowIcon />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[14px] text-[#111827]">
            <span>Dukurikire kuri</span>
            <div className="flex items-center gap-3 text-[#6b7280]">
              {footerSocials.map((social) => (
                <span key={social} className="text-[18px] leading-none">
                  {social}
                </span>
              ))}
            </div>
            <button type="button">Amabwiriza ku mikoreshereze</button>
            <button type="button">Uko sisitemu ihagaze</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
