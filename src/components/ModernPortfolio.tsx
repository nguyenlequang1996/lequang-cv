import React from 'react';
import {
  Award,
  Atom,
  Brain,
  Braces,
  Briefcase,
  Box,
  Cloud,
  Code2,
  Database,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  MessageSquare,
  MessageSquareText,
  MousePointerClick,
  Paintbrush,
  Phone,
  Plug,
  Server,
  Smartphone,
  Sparkles,
  Tag,
  Triangle,
  Users,
  Handshake,
  GitBranch,
  Layers,
  Workflow,
  Wind,
  type LucideIcon,
} from 'lucide-react';
import { ResumeContent, SkillTone } from '../types/resume';
import { formatExperienceDuration, getExperienceDuration } from '../utils/experienceDuration';

interface ModernPortfolioProps {
  data: ResumeContent;
}

const skillToneClasses: Record<SkillTone, { heading: string; badge: string }> = {
  teal: {
    heading: 'text-teal-800 dark:text-teal-200',
    badge: 'border-teal-200 bg-teal-50 text-teal-900 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-200',
  },
  sky: {
    heading: 'text-sky-800 dark:text-sky-200',
    badge: 'border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-200',
  },
  cyan: {
    heading: 'text-cyan-800 dark:text-cyan-200',
    badge: 'border-cyan-200 bg-cyan-50 text-cyan-900 dark:border-cyan-800 dark:bg-cyan-950/60 dark:text-cyan-200',
  },
  lime: {
    heading: 'text-lime-800 dark:text-lime-200',
    badge: 'border-lime-200 bg-lime-50 text-lime-900 dark:border-lime-800 dark:bg-lime-950/60 dark:text-lime-200',
  },
  amber: {
    heading: 'text-amber-800 dark:text-amber-200',
    badge: 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200',
  },
  slate: {
    heading: 'text-slate-700 dark:text-slate-200',
    badge: 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200',
  },
};

const skillIcons: Record<string, LucideIcon> = {
  ReactJS: Atom,
  'Next.js': Layers,
  TypeScript: Braces,
  'JavaScript (ES6+)': Code2,
  'HTML5 / CSS3': Paintbrush,
  'Tailwind CSS': Wind,
  PWA: Smartphone,
  'Node.js (ExpressJS)': Server,
  'C# / .NET / ASP.NET MVC': Code2,
  'RESTful APIs': Plug,
  Oracle: Database,
  PostgreSQL: Database,
  'MS SQL Server': Database,
  MySQL: Database,
  MongoDB: Database,
  'Microsoft Azure DevOps': Cloud,
  'Azure Pipelines (CI/CD)': Workflow,
  'Azure Repos & Boards': GitBranch,
  'Azure App Service': Server,
  Docker: Box,
  'Git / SVN': GitBranch,
  Vercel: Triangle,
  Puppeteer: MousePointerClick,
  Gemini: Sparkles,
  Claude: Brain,
  ChatGPT: MessageSquare,
  'AI-Assisted Coding & Debugging': Code2,
  'Lập trình & Debug cùng AI': Code2,
  'Prompt Engineering': MessageSquareText,
  'English (TOEIC 525)': Languages,
  'Tiếng Anh (TOEIC 525)': Languages,
  Teamwork: Users,
  'Làm việc nhóm': Users,
  'Cross-functional Collaboration': Handshake,
  'Phối hợp liên phòng ban': Handshake,
};

const ModernPortfolioComponent: React.FC<ModernPortfolioProps> = ({ data }) => {
  return (
    <main className="no-print mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-10">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div className="space-y-3 md:flex-1">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">
              {data.ui.yearsExpBadge}
            </p>
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              {data.name}
            </h1>
            <p className="text-lg font-medium text-teal-700 dark:text-teal-300">
              {data.roleTitle}
            </p>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <div className="flex min-w-0 flex-1 flex-col gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 sm:p-4 sm:text-sm">
              <a
                href={`mailto:${data.contact.email}`}
                className="inline-flex items-center gap-2.5 transition-colors hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 dark:hover:text-teal-300 dark:focus-visible:ring-offset-slate-950"
              >
                <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-300" />
                <span className="break-all">{data.contact.email}</span>
              </a>
              <a
                href={`tel:${data.contact.phone}`}
                className="inline-flex items-center gap-2.5 transition-colors hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 dark:hover:text-teal-300 dark:focus-visible:ring-offset-slate-950"
              >
                <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-300" />
                <span>{data.contact.phone}</span>
              </a>
              <div className="inline-flex items-center gap-2.5">
                <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-teal-700 dark:text-teal-300" />
                <span>{data.contact.location}</span>
              </div>
            </div>
            <img
              src={data.profileImage}
              alt={data.name}
              className="h-32 w-[5.5rem] shrink-0 rounded-lg border border-slate-200 object-cover object-top dark:border-slate-700 sm:h-36 sm:w-28"
            />
          </div>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-6 dark:border-slate-800">
          <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            {data.ui.sections.summary}
          </h2>
          <p className="max-w-prose leading-relaxed text-slate-700 dark:text-slate-300">
            {data.summary}
          </p>
        </div>
      </section>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-800 dark:bg-teal-900/40 dark:text-teal-200">
              <Briefcase className="h-4 w-4" />
            </div>
            <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              {data.ui.sections.experience}
            </h2>
          </div>

          <div className="relative space-y-5 before:absolute before:bottom-2 before:left-3.5 before:top-2 before:w-px before:bg-slate-200 dark:before:bg-slate-800">
            {data.experiences.map((exp) => (
              <article key={exp.id} className="relative pl-10">
                <span
                  className={`absolute left-2 top-5 h-3.5 w-3.5 rounded-full border-2 border-white dark:border-slate-950 ${
                    exp.isCurrent
                      ? 'bg-teal-700 ring-4 ring-teal-700/20'
                      : 'bg-slate-400 dark:bg-slate-600'
                  }`}
                />

                <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition duration-150 ease-out hover:border-teal-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {exp.company}
                      </h3>
                      <p className="text-sm font-medium text-teal-700 dark:text-teal-300">
                        {exp.role}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-2">
                      {exp.isCurrent && (
                        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                          {data.ui.currentBadge}
                        </span>
                      )}
                      <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {exp.period}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {formatExperienceDuration(
                          getExperienceDuration(exp),
                          data.ui.experienceDuration,
                        )}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-3.5 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {exp.highlights.map((item, idx) => (
                      <li key={`${exp.id}-${idx}`} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-700 dark:bg-teal-300" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exp.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="space-y-6 lg:col-span-4">
          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-800 dark:bg-teal-900/40 dark:text-teal-200">
                <Code2 className="h-4 w-4" />
              </div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {data.ui.sections.skills}
              </h2>
            </div>

            <div className="space-y-4">
              {data.skills.map((group) => {
                const tone = skillToneClasses[group.tone];

                return (
                  <div key={group.category}>
                    <h3 className={`mb-1.5 text-xs font-bold uppercase tracking-wider ${tone.heading}`}>
                      {group.category}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((skill) => {
                        const SkillIcon = skillIcons[skill] ?? Tag;

                        return (
                          <span
                            key={skill}
                            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors duration-150 ${tone.badge}`}
                          >
                            <SkillIcon aria-hidden="true" className="h-3 w-3 shrink-0" />
                            <span>{skill}</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-800 dark:bg-teal-900/40 dark:text-teal-200">
                <GraduationCap className="h-4 w-4" />
              </div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {data.ui.sections.education}
              </h2>
            </div>

            {data.education.map((edu) => (
              <div key={edu.institution} className="space-y-1">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {edu.institution}
                </h3>
                <p className="text-sm font-medium text-teal-700 dark:text-teal-300">
                  {edu.degree}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300">{edu.period}</p>
              </div>
            ))}
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-800 dark:bg-teal-900/40 dark:text-teal-200">
                <Award className="h-4 w-4" />
              </div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {data.ui.sections.certifications}
              </h2>
            </div>

            <div className="space-y-3">
              {data.certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950"
                >
                  <span className="inline-block rounded-sm bg-teal-50 px-2 py-0.5 text-[11px] font-bold text-teal-800 dark:bg-teal-900/40 dark:text-teal-200">
                    {cert.yearOrBadge}
                  </span>
                  <p className="mt-1.5 text-xs font-medium leading-snug text-slate-800 dark:text-slate-200">
                    {cert.title}
                  </p>
                  {cert.detail && (
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                      {cert.detail}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
};

export const ModernPortfolio = React.memo(ModernPortfolioComponent);
