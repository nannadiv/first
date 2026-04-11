import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ServiceCard from '../components/servicecard';
import { useBackendData } from '../context/BackendDataContext';

export default function Services() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get('category') || 'All';
  const search = searchParams.get('search') || '';
  const [draftCategory, setDraftCategory] = useState(selectedCategory);
  const [draftSearch, setDraftSearch] = useState(search);
  const { services, categories, servicesStatus, servicesError, fetchServices } = useBackendData();

  useEffect(() => {
    fetchServices({
      category: selectedCategory,
      search,
    }).catch(() => {});
  }, [fetchServices, search, selectedCategory]);

  function handleFilterSubmit(event) {
    event.preventDefault();

    const nextSearch = draftSearch.trim();
    const nextCategory = draftCategory;
    const nextParams = new URLSearchParams();

    if (nextSearch) {
      nextParams.set('search', nextSearch);
    }

    if (nextCategory !== 'All') {
      nextParams.set('category', nextCategory);
    }

    setSearchParams(nextParams);
  }

  return (
    <div className="min-h-screen bg-[#f4f9ff] text-[#10213f]">
      <header className="overflow-hidden bg-gradient-to-r from-[#0759a5] via-[#0e84dd] to-[#3db6ff] text-white">
        <div className="mx-auto max-w-[1160px] px-4 py-6">
          <Link to="/" className="text-[25px] font-light tracking-[-0.05em]">
            <span className="font-semibold tracking-[-0.07em]">irembo</span>
            <span className="ml-1">Gov</span>
          </Link>

          <div className="mt-10 grid gap-8 pb-10 md:grid-cols-[1.15fr_0.85fr] md:items-end">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-white/75">Serivisi za Leta</p>
              <h1 className="mt-3 text-[38px] font-semibold tracking-[-0.04em] md:text-[52px]">Shaka serivisi za Irembo</h1>
              <p className="mt-4 max-w-[620px] text-[16px] leading-7 text-white/88">
                Hitamo serivisi ushaka, reba ibisabwa, hanyuma wohereze dosiye yawe ukoresheje backend nyayo ya
                porogaramu.
              </p>
            </div>

            <div className="rounded-[28px] bg-white/14 p-6 backdrop-blur">
              <p className="text-[14px] font-semibold text-white/90">Kuboneka kuri system</p>
              <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                <div className="rounded-[20px] bg-white/12 p-4">
                  <p className="text-white/70">Serivisi</p>
                  <p className="mt-2 text-[26px] font-semibold text-white">{services.length}</p>
                </div>
                <div className="rounded-[20px] bg-white/12 p-4">
                  <p className="text-white/70">Ibyiciro</p>
                  <p className="mt-2 text-[26px] font-semibold text-white">{Math.max(categories.length - 1, 0)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1160px] px-4 py-10">
        <section className="rounded-[28px] border border-[#dceafb] bg-white p-6 shadow-[0_24px_48px_rgba(14,132,221,0.08)]">
          <form onSubmit={handleFilterSubmit} className="grid gap-4 md:grid-cols-[1.2fr_0.8fr_auto]">
            <input
              type="search"
              value={draftSearch}
              onChange={(event) => setDraftSearch(event.target.value)}
              placeholder="Shakisha serivisi, ikigo cyangwa ibisobanuro"
              className="h-14 rounded-[18px] border border-[#cfe1f5] bg-[#f8fbff] px-4 text-[15px] outline-none transition focus:border-[#0e84dd]"
            />

            <select
              value={draftCategory}
              onChange={(event) => setDraftCategory(event.target.value)}
              className="h-14 rounded-[18px] border border-[#cfe1f5] bg-[#f8fbff] px-4 text-[15px] outline-none transition focus:border-[#0e84dd]"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === 'All' ? 'Ibyiciro byose' : category}
                </option>
              ))}
            </select>

            <button
              type="submit"
              disabled={servicesStatus === 'loading'}
              className="h-14 rounded-[18px] bg-[#0e84dd] px-6 text-[15px] font-semibold text-white transition hover:bg-[#0a6eb9] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {servicesStatus === 'loading' ? 'Birimo...' : 'Shakisha'}
            </button>
          </form>
        </section>

        <section className="mt-8">
          {(servicesStatus === 'loading' || servicesStatus === 'idle') && (
            <div className="rounded-[24px] border border-dashed border-[#bfd7f2] bg-white p-10 text-center text-[#4b6481]">
              Gutegura urutonde rwa serivisi...
            </div>
          )}

          {servicesStatus === 'error' && (
            <div className="rounded-[24px] border border-[#f3c7c7] bg-[#fff5f5] p-10 text-center text-[#9a3535]">
              {servicesError}
            </div>
          )}

          {servicesStatus === 'success' && (
            <div className="grid gap-6 md:grid-cols-2">
              {services.length > 0 ? (
                services.map((service) => <ServiceCard key={service.id} service={service} />)
              ) : (
                <div className="rounded-[24px] border border-dashed border-[#bfd7f2] bg-white p-10 text-center text-[#4b6481] md:col-span-2">
                  Nta serivisi zibonywe zihuye n'ishakisha ryawe.
                </div>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
