import React from 'react';
import { Link } from 'react-router-dom';

export default function ServiceCard({ service }) {
  return (
    <article className="group flex h-full flex-col rounded-[22px] border border-[#d7e8fb] bg-white p-6 shadow-[0_14px_30px_rgba(15,23,42,0.05)] transition hover:-translate-y-1 hover:shadow-[0_22px_38px_rgba(14,132,221,0.14)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#0d7ed8]">{service.category}</p>
          <h2 className="mt-3 text-[22px] font-semibold tracking-[-0.03em] text-[#10213f]">{service.title}</h2>
        </div>
        <span className="rounded-full bg-[#eef6fd] px-3 py-1 text-[12px] font-semibold text-[#165baf]">{service.agency}</span>
      </div>

      <p className="mt-4 text-[15px] leading-7 text-[#46617f]">{service.description}</p>

      <dl className="mt-5 grid grid-cols-2 gap-3 rounded-[18px] bg-[#f6faff] p-4 text-[14px] text-[#27415f]">
        <div>
          <dt className="text-[12px] uppercase tracking-[0.12em] text-[#6b87a5]">Igiciro</dt>
          <dd className="mt-1 font-semibold">{service.fee.toLocaleString()} RWF</dd>
        </div>
        <div>
          <dt className="text-[12px] uppercase tracking-[0.12em] text-[#6b87a5]">Igihe</dt>
          <dd className="mt-1 font-semibold">{service.turnaround}</dd>
        </div>
      </dl>

      <div className="mt-6 flex items-center justify-between">
        <span className="text-[14px] text-[#53708f]">Kuboneka: {service.availability}</span>
        <Link
          to={`/services/${service.id}`}
          className="inline-flex items-center gap-2 rounded-full bg-[#0e84dd] px-4 py-2 text-[14px] font-semibold text-white transition group-hover:bg-[#0a6eb9]"
        >
          Fungura
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
