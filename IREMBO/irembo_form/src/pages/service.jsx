import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useBackendData } from '../context/BackendDataContext';

const initialForm = {
  fullName: '',
  nationalId: '',
  phone: '',
  district: '',
  notes: '',
};

export default function Service() {
  const { serviceId } = useParams();
  const [form, setForm] = useState(initialForm);
  const {
    serviceDetails,
    serviceStatusById,
    serviceErrorById,
    lastApplication,
    applicationStatus,
    applicationFeedback,
    fetchServiceById,
    submitApplication,
  } = useBackendData();

  const service = serviceDetails[serviceId];
  const pageStatus = serviceStatusById[serviceId] || 'idle';

  useEffect(() => {
    fetchServiceById(serviceId).catch(() => {});
  }, [fetchServiceById, serviceId]);

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      await submitApplication({
        serviceId,
        ...form,
      });
      setForm(initialForm);
    } catch (error) {
      return error;
    }
  }

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  if (pageStatus === 'loading' || pageStatus === 'idle') {
    return <div className="min-h-screen bg-[#f4f9ff] p-8 text-center text-[#4b6481]">Gutegura serivisi...</div>;
  }

  if (pageStatus === 'error') {
    return <div className="min-h-screen bg-[#f4f9ff] p-8 text-center text-[#9a3535]">{serviceErrorById[serviceId]}</div>;
  }

  return (
    <div className="min-h-screen bg-[#f4f9ff] text-[#10213f]">
      <header className="border-b border-[#d8e7f7] bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between px-4 py-5">
          <Link to="/services" className="text-[15px] font-semibold text-[#0e84dd]">
            ← Subira kuri serivisi
          </Link>
          <span className="rounded-full bg-[#eef6fd] px-4 py-2 text-[13px] font-semibold text-[#1a68c5]">
            {service.category}
          </span>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1160px] gap-8 px-4 py-10 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="rounded-[30px] bg-gradient-to-br from-[#0d6fc0] to-[#33a8f2] p-8 text-white shadow-[0_26px_48px_rgba(14,132,221,0.22)]">
          <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-white/72">{service.agency}</p>
          <h1 className="mt-4 text-[38px] font-semibold tracking-[-0.04em]">{service.title}</h1>
          <p className="mt-4 text-[16px] leading-7 text-white/88">{service.description}</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-[22px] bg-white/14 p-4">
              <p className="text-[12px] uppercase tracking-[0.14em] text-white/70">Igiciro</p>
              <p className="mt-2 text-[20px] font-semibold">{service.fee.toLocaleString()} RWF</p>
            </div>
            <div className="rounded-[22px] bg-white/14 p-4">
              <p className="text-[12px] uppercase tracking-[0.14em] text-white/70">Igihe</p>
              <p className="mt-2 text-[20px] font-semibold">{service.turnaround}</p>
            </div>
            <div className="rounded-[22px] bg-white/14 p-4">
              <p className="text-[12px] uppercase tracking-[0.14em] text-white/70">Kuboneka</p>
              <p className="mt-2 text-[20px] font-semibold">{service.availability}</p>
            </div>
          </div>

          <div className="mt-8 rounded-[24px] bg-white/10 p-6">
            <h2 className="text-[20px] font-semibold">Ibisabwa</h2>
            <ul className="mt-4 space-y-3 text-[15px] text-white/88">
              {service.requirements.map((requirement) => (
                <li key={requirement} className="flex gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#ffd44d]" />
                  <span>{requirement}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-[30px] border border-[#dceafb] bg-white p-8 shadow-[0_22px_42px_rgba(15,23,42,0.05)]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#7c95b0]">Gusaba serivisi</p>
              <h2 className="mt-3 text-[32px] font-semibold tracking-[-0.04em] text-[#10213f]">Ohereza dosiye</h2>
            </div>
            <span className="rounded-full bg-[#eef6fd] px-4 py-2 text-[13px] font-semibold text-[#1a68c5]">Backend live</span>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block text-[15px] font-medium text-[#1f3552]">Amazina yose</label>
              <input
                name="fullName"
                value={form.fullName}
                onChange={updateField}
                className="h-12 w-full rounded-[16px] border border-[#d1e2f5] bg-[#f9fbff] px-4 outline-none transition focus:border-[#0e84dd]"
                placeholder="Andika amazina yawe"
                required
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-[15px] font-medium text-[#1f3552]">Indangamuntu</label>
                <input
                  name="nationalId"
                  value={form.nationalId}
                  onChange={updateField}
                  className="h-12 w-full rounded-[16px] border border-[#d1e2f5] bg-[#f9fbff] px-4 outline-none transition focus:border-[#0e84dd]"
                  placeholder="16..."
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-[15px] font-medium text-[#1f3552]">Nomero ya telefoni</label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={updateField}
                  className="h-12 w-full rounded-[16px] border border-[#d1e2f5] bg-[#f9fbff] px-4 outline-none transition focus:border-[#0e84dd]"
                  placeholder="07..."
                  required
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-[15px] font-medium text-[#1f3552]">Akarere</label>
              <input
                name="district"
                value={form.district}
                onChange={updateField}
                className="h-12 w-full rounded-[16px] border border-[#d1e2f5] bg-[#f9fbff] px-4 outline-none transition focus:border-[#0e84dd]"
                placeholder="Urugero: Gasabo"
              />
            </div>

            <div>
              <label className="mb-2 block text-[15px] font-medium text-[#1f3552]">Ibisobanuro by'inyongera</label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={updateField}
                rows="5"
                className="w-full rounded-[16px] border border-[#d1e2f5] bg-[#f9fbff] px-4 py-3 outline-none transition focus:border-[#0e84dd]"
                placeholder="Andika ibisobanuro byagufasha kuzuza serivisi"
              />
            </div>

            <button
              type="submit"
              disabled={applicationStatus === 'submitting'}
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#0e84dd] px-7 text-[15px] font-semibold text-white transition hover:bg-[#0a6eb9] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {applicationStatus === 'submitting' ? 'Kohereza...' : 'Ohereza dosiye'}
            </button>
          </form>

          {applicationFeedback && (
            <div
              className={`mt-6 rounded-[18px] p-4 text-[14px] ${
                applicationStatus === 'success' ? 'bg-[#effaf4] text-[#256645]' : 'bg-[#fff5f5] text-[#9a3535]'
              }`}
            >
              <p className="m-0 font-semibold">{applicationFeedback}</p>
              {lastApplication && (
                <p className="mt-2 text-[13px]">
                  Reference: <span className="font-semibold">{lastApplication.id}</span>
                </p>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
