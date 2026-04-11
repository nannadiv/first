import React from 'react';

const navItems = [
  { label: 'Ahatangirwa ubufasha', kind: 'help' },
  { label: 'Iyandikishe', kind: 'user' },
  { label: 'Kwinjira', kind: 'login' },
];

const socials = ['X', 'ig', 'f', 'in'];

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 4.2a4.6 4.6 0 0 0-4.6 4.6v2.4L6 14h12l-1.4-2.8V8.8A4.6 4.6 0 0 0 12 4.2Z" />
      <path d="M10.3 17a2 2 0 0 0 3.4 0" />
    </svg>
  );
}

function NavIcon({ kind }) {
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

function SearchIcon({ className = 'h-[16px] w-[16px]' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="6" />
      <path d="m19 19-4.3-4.3" />
    </svg>
  );
}

function SearchGraphic() {
  return (
    <div className="relative h-[560px] w-[700px] max-w-full overflow-hidden max-[900px]:h-[420px]">
      <div className="absolute left-1/2 top-0 h-[620px] w-[620px] -translate-x-1/2 rounded-[180px] bg-[#0b7fdf] max-[900px]:h-[420px] max-[900px]:w-[420px] max-[900px]:rounded-[120px]">
        <div className="absolute left-[196px] top-[110px] h-[188px] w-[188px] rounded-full border-[34px] border-white max-[900px]:left-[132px] max-[900px]:top-[76px] max-[900px]:h-[132px] max-[900px]:w-[132px] max-[900px]:border-[24px]" />
        <div className="absolute left-[336px] top-[290px] h-[42px] w-[152px] rotate-45 rounded-full bg-white max-[900px]:left-[228px] max-[900px]:top-[204px] max-[900px]:h-[30px] max-[900px]:w-[108px]" />
      </div>
    </div>
  );
}

function FooterHelpIcon() {
  return (
    <span className="flex h-[24px] w-[24px] items-center justify-center rounded-full border-2 border-current text-[13px] font-semibold">
      ?
    </span>
  );
}

function FooterArrow() {
  return (
    <svg viewBox="0 0 20 20" className="h-[14px] w-[14px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M6 14 14 6" />
      <path d="M8 6h6v6" />
    </svg>
  );
}

export default function Search() {
  return (
    <div className="min-h-screen bg-white text-[#1f2937]">
      <div className="bg-[#ffc82e]">
        <div className="mx-auto flex h-[56px] max-w-[1366px] items-center justify-center gap-3 px-4 text-[15px] text-[#202736]">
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
          <div className="text-[27px] font-light tracking-[-0.04em]">
            <span className="font-semibold tracking-[-0.06em]">irembo</span>
            <span className="ml-1">Gov</span>
          </div>

          <div className="flex items-center gap-10 text-[14px] max-[900px]:flex-wrap max-[900px]:gap-5">
            {navItems.map((item) => (
              <button key={item.label} type="button" className="flex items-center gap-2 whitespace-nowrap text-white/95">
                <NavIcon kind={item.kind} />
                <span>{item.label}</span>
              </button>
            ))}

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

      <main className="bg-white">
        <section className="border-b border-[#e3e8ee] bg-white shadow-[0_1px_6px_rgba(0,0,0,0.08)]">
          <div className="mx-auto flex min-h-[102px] max-w-[1366px] items-center gap-5 px-[122px] max-[1100px]:px-6 max-[900px]:flex-col max-[900px]:items-start max-[900px]:py-6">
            <h1 className="m-0 text-[20px] font-normal text-black">Gushakisha dosiye</h1>

            <form className="flex h-[40px] items-stretch overflow-hidden rounded-[4px] border border-[#cfd6de] bg-white">
              <div className="relative flex items-center border-r border-[#d7dee8] bg-white">
                <select className="h-full appearance-none bg-transparent pl-11 pr-9 text-[14px] text-[#4b5563] outline-none">
                  <option>Nomero ya dosiye</option>
                </select>
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[12px] text-[#7c8795]">▼</span>
              </div>

              <div className="flex items-center gap-2 px-3 text-[#c0c7d2]">
                <SearchIcon className="h-[15px] w-[15px]" />
                <input
                  type="text"
                  placeholder="Gushakisha dosiye"
                  className="w-[170px] border-none bg-transparent text-[14px] text-[#4b5563] outline-none placeholder:text-[#c0c7d2]"
                />
              </div>

              <button type="button" className="flex w-[31px] items-center justify-center bg-[#6698d7] text-white">
                <SearchIcon className="h-[15px] w-[15px]" />
              </button>
            </form>
          </div>
        </section>

        <section className="relative overflow-hidden bg-white">
          <div className="mx-auto flex min-h-[430px] max-w-[1366px] items-start justify-center px-4 pt-0">
            <SearchGraphic />
          </div>
        </section>
      </main>

      <footer className="bg-white pb-[18px]">
        <div className="mx-auto flex max-w-[1366px] items-center justify-between gap-4 px-[118px] text-[14px] max-[1100px]:px-6 max-[1000px]:flex-col max-[1000px]:items-start">
          <p className="m-0 whitespace-nowrap text-black">Uburenganzira bw'Irembo 2026 burabuharizwa</p>

          <div className="flex flex-wrap items-center gap-5 text-[#2344ff]">
            <button type="button" className="flex items-center gap-3 font-semibold">
              <FooterHelpIcon />
              <span>Ahatangirwa ubufasha</span>
            </button>

            <button type="button" className="flex items-center gap-2 font-semibold">
              <span className="text-[16px]">◌</span>
              <span>Sura IremboPlus</span>
              <FooterArrow />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-black">
            <span>Dukurikire kuri</span>
            <div className="flex items-center gap-4 text-[15px] text-[#6b7280]">
              {socials.map((social) => (
                <span key={social} className="leading-none">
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
