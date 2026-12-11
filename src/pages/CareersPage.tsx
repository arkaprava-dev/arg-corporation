import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search } from 'lucide-react';
import { JOB_ROLES } from '../data/careers';
import { CareerDepartment } from '../types';
import { HairlineRule, ScenarioBadge, SectionHeader } from '../components/ui/MotionPrimitives';

const DEPARTMENTS: ('All' | CareerDepartment)[] = [
  'All',
  'Engineering',
  'Artificial Intelligence',
  'Research',
  'Product Development',
  'Corporate Strategy',
  'Finance',
  'Global Operations'
];

export const CareersPage: React.FC = () => {
  const [dept, setDept] = useState<'All' | CareerDepartment>('All');
  const [query, setQuery] = useState('');

  const filteredRoles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return JOB_ROLES.filter((role) => {
      const matchDept = dept === 'All' || role.department === dept;
      const matchQ =
        !q ||
        role.title.toLowerCase().includes(q) ||
        role.division.toLowerCase().includes(q) ||
        role.location.toLowerCase().includes(q) ||
        role.summary.toLowerCase().includes(q);
      return matchDept && matchQ;
    });
  }, [dept, query]);

  return (
    <div className="pt-[72px] bg-[#050608] text-[#F4F6FA]">
      <section className="py-20 lg:py-28 bg-arch-grid">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <ScenarioBadge label="2045 Scenario Talent Portal · Demonstration" className="mb-6" />
          <h1 className="font-display text-4xl sm:text-6xl font-light tracking-[-0.032em] leading-[1.04] max-w-4xl">
            Careers at{' '}
            <span className="font-serif-editorial italic text-[#DBEAFE]">ARG Corporation</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-[#9CA3B4] max-w-3xl leading-relaxed font-light">
            Join an institution built for technical depth and generational durability across software
            systems, frontier AI, photonic research, simulation, corporate strategy, finance, and global
            operations.
          </p>
        </div>
      </section>

      <HairlineRule />

      <section className="py-10 bg-[#07090D]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative max-w-md w-full">
              <Search className="w-4 h-4 text-[#666E7E] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search roles, divisions, or hubs..."
                aria-label="Search open career roles"
                className="w-full pl-11 pr-4 py-3 rounded-full bg-[#050608] border border-white/[0.12] text-sm text-[#F4F6FA] placeholder-[#666E7E] focus:border-[#3B82F6] focus:outline-none"
              />
            </div>
            <span className="font-mono-tech text-xs text-[#666E7E]">
              {filteredRoles.length} ILLUSTRATIVE SCENARIO ROLES
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {DEPARTMENTS.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDept(d)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono-tech border transition-colors ${
                  dept === d
                    ? 'border-[#3B82F6] bg-[#3B82F6]/15 text-white'
                    : 'border-white/10 bg-[#050608] text-[#9CA3B4] hover:text-white'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </section>

      <HairlineRule />

      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <SectionHeader
            index="01"
            eyebrow="Open Positions"
            title="Opportunities across"
            serifAccent="seven institutional disciplines."
            className="mb-12"
          />

          <div className="divide-y divide-white/[0.08]">
            {filteredRoles.length === 0 ? (
              <div className="py-12 text-center text-[#9CA3B4]">
                No positions matched your filter criteria.
              </div>
            ) : (
              filteredRoles.map((role) => (
                <Link
                  key={role.id}
                  to={`/careers/${role.id}`}
                  className="group py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:bg-white/[0.02] px-6 -mx-6 rounded-3xl transition-colors"
                >
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono-tech uppercase tracking-[0.16em]">
                      <span className="text-[#3B82F6]">{role.department}</span>
                      <span className="text-[#666E7E]">·</span>
                      <span className="text-[#9CA3B4]">{role.division}</span>
                      <span className="text-[#666E7E]">·</span>
                      <span className="text-[#666E7E]">{role.level}</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-light text-[#F4F6FA] group-hover:text-[#3B82F6] transition-colors">
                      {role.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#9CA3B4] leading-relaxed">{role.summary}</p>
                  </div>

                  <div className="flex items-center gap-6 shrink-0">
                    <div className="text-left lg:text-right">
                      <div className="text-xs text-[#E2E8F0]">{role.location}</div>
                      <div className="text-[11px] font-mono-tech text-[#666E7E] mt-0.5">
                        {role.workModel}
                      </div>
                    </div>
                    <span className="w-10 h-10 rounded-full border border-white/[0.12] group-hover:border-[#3B82F6] flex items-center justify-center text-[#9CA3B4] group-hover:text-white transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
