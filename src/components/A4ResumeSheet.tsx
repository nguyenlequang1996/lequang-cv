import React from 'react';
import { ResumeContent } from '../types/resume';
import { formatExperienceDuration, getExperienceDuration } from '../utils/experienceDuration';

interface A4ResumeSheetProps {
  data: ResumeContent;
  isPreview?: boolean;
}

const A4ResumeSheetComponent: React.FC<A4ResumeSheetProps> = ({ data, isPreview = false }) => {
  return (
    <article
      className={
        isPreview
          ? 'mx-auto w-full max-w-[210mm] bg-white p-[11mm] text-slate-900 shadow-xl ring-1 ring-slate-200'
          : 'print-only hidden bg-white text-slate-900'
      }
    >
      <header className="border-b-2 border-slate-800 pb-2.5">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <h1 className="text-3xl font-bold tracking-wide text-slate-900">
              {data.name}
            </h1>
            <p className="text-sm font-medium uppercase tracking-widest text-slate-600">
              {data.roleTitle}
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1 text-right text-[11.5px] leading-snug text-slate-700">
            <div>
              <div>{data.contact.email}</div>
              <div>{data.contact.phone}</div>
              <div>{data.contact.location}</div>
            </div>
            <img
              src={`${import.meta.env.BASE_URL}qrcode.png`}
              alt="Mã QR để xem CV"
              className="h-[15mm] w-[15mm] rounded-sm border border-slate-300 object-contain"
            />
          </div>
          <img
            src={data.profileImage}
            alt={data.name}
            className="h-[34mm] w-[27mm] shrink-0 rounded-md border border-slate-300 object-cover object-top"
          />
        </div>
      </header>

      <section className="mt-2.5 pb-2.5">
        <h2 className="border-b border-slate-300 pb-0.5 text-xs font-bold uppercase tracking-wider text-slate-800">
          {data.ui.sections.summary}
        </h2>
        <p className="mt-1 mb-3 text-[11.5px] leading-relaxed text-slate-700">
          {data.summary}
        </p>
      </section>

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-4 space-y-3 border-r border-slate-200 pr-3.5">
          <section>
            <h2 className="border-b border-slate-300 pb-0.5 text-xs font-bold uppercase tracking-wider text-slate-800">
              {data.ui.sections.skills}
            </h2>
            <div className="mt-1.5 space-y-1.5">
              {data.skills.map((group) => (
                <div key={group.category}>
                  <div className="text-[10.5px] font-bold uppercase text-slate-600">
                    {group.category}
                  </div>
                  <div className="text-[11px] leading-snug text-slate-800">
                    {group.items.join(' • ')}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="border-b border-slate-300 pb-0.5 text-xs font-bold uppercase tracking-wider text-slate-800">
              {data.ui.sections.education}
            </h2>
            <div className="mt-1.5 space-y-1">
              {data.education.map((edu) => (
                <div key={edu.institution} className="text-[11.5px]">
                  <div className="font-bold text-slate-900">{edu.institution}</div>
                  <div className="text-slate-700">{edu.degree}</div>
                  <div className="text-[10.5px] text-slate-700">{edu.period}</div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="border-b border-slate-300 pb-0.5 text-xs font-bold uppercase tracking-wider text-slate-800">
              {data.ui.sections.certifications}
            </h2>
            <div className="mt-1.5 space-y-1.5">
              {data.certifications.map((cert) => (
                <div key={cert.title} className="text-[11.5px] leading-snug">
                  <div className="font-medium text-slate-900">{cert.title}</div>
                  <div className="text-[10.5px] text-slate-700">
                    {cert.detail ? `${cert.detail} • ${cert.yearOrBadge}` : cert.yearOrBadge}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="col-span-8">
          <h2 className="border-b border-slate-300 pb-0.5 text-xs font-bold uppercase tracking-wider text-slate-800">
            {data.ui.sections.experience}
          </h2>
          <div className="mt-1.5 space-y-2.5">
            {data.experiences.map((exp) => (
              <div key={exp.id} className="pb-4">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-xs font-bold text-slate-900">
                    {exp.company}
                  </h3>
                  <span className="shrink-0 text-[10.5px] font-medium text-slate-600">
                    {exp.period}
                    <span className="font-normal text-slate-500">
                      {' · '}
                      {formatExperienceDuration(
                        getExperienceDuration(exp),
                        data.ui.experienceDuration,
                      )}
                    </span>
                  </span>
                </div>
                <div className="text-[11.5px] font-medium text-slate-700">
                  {exp.role}
                </div>
                <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[11px] leading-snug text-slate-700">
                  {exp.highlights.map((item, idx) => (
                    <li key={`${exp.id}-print-${idx}`}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};

export const A4ResumeSheet = React.memo(A4ResumeSheetComponent);
