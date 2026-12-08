import React, { useState } from 'react';
import {
  Zap,
  Wrench,
  Wind,
  Disc,
  Snowflake,
  Flame,
  Droplets,
  Hammer,
  Sparkles,
  Cpu,
  Clock,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { repairoService } from '../../services/repairoService';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Zap: <Zap className="w-4 h-4" />,
  Wrench: <Wrench className="w-4 h-4" />,
  Wind: <Wind className="w-4 h-4" />,
  Disc: <Disc className="w-4 h-4" />,
  Snowflake: <Snowflake className="w-4 h-4" />,
  Flame: <Flame className="w-4 h-4" />,
  Droplets: <Droplets className="w-4 h-4" />,
  Hammer: <Hammer className="w-4 h-4" />,
  Sparkles: <Sparkles className="w-4 h-4" />,
  Cpu: <Cpu className="w-4 h-4" />
};

export const AllServicesView: React.FC = () => {
  const { setSelectedSkillForBooking, setIsReportModalOpen, verifiedProfessionals } = useApp();
  const [selectedCatId, setSelectedCatId] = useState<string>('electrical');

  const categories = repairoService.getCategories();
  const activeCategory = categories.find((c) => c.id === selectedCatId) || categories[0];

  const handleBookSkill = (skillId: string) => {
    setSelectedSkillForBooking({
      categoryId: activeCategory.id,
      skillId
    });
    setIsReportModalOpen(true);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-8 text-slate-900">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Verified Services & Sub-Skills</h2>
        <p className="text-sm text-slate-600 mt-1">
          Select your exact household requirement for certified specialist matching
        </p>
      </div>

      {/* Category selector row */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setSelectedCatId(c.id)}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap border transition-colors flex items-center gap-2 cursor-pointer ${
              selectedCatId === c.id
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-slate-300'
            }`}
          >
            {CATEGORY_ICONS[c.iconName] || <Wrench className="w-4 h-4" />}
            <span>{c.name}</span>
          </button>
        ))}
      </div>

      {/* Skills list for selected category */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">{activeCategory.name}</h3>
            <p className="text-sm text-slate-600 mt-0.5">{activeCategory.description}</p>
          </div>
          <span className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg w-fit tabular-nums">
            {activeCategory.skills.length} Specializations
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeCategory.skills.map((skill) => {
            const matchedPros = verifiedProfessionals.filter(
              (pro) =>
                (Array.isArray(pro.specializedSkills) && pro.specializedSkills.includes(skill.id)) ||
                pro.primaryCategory === activeCategory.id
            );
            return (
              <div
                key={skill.id}
                className="p-5 rounded-2xl border border-slate-200 hover:border-emerald-400 transition-colors flex flex-col justify-between space-y-4 bg-slate-50/50"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="font-bold text-slate-900 text-base">{skill.name}</h4>
                    <span className="text-sm font-extrabold text-emerald-800 tabular-nums bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 shrink-0">
                      ₹{skill.baseCharge}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1.5 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-slate-400" />
                    Estimated time: {skill.estimatedDuration}
                  </p>

                  <div className="mt-3.5">
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Common problems solved:</p>
                    <ul className="mt-1.5 space-y-1.5 text-sm text-slate-700">
                      {skill.commonIssues.slice(0, 3).map((iss, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                          <span>{iss}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-500 font-medium">
                    {matchedPros.length > 0
                      ? `${matchedPros.length} specialist${matchedPros.length > 1 ? 's' : ''} nearby`
                      : 'Real-time dispatch on demand'}
                  </span>
                  <button
                    onClick={() => handleBookSkill(skill.id)}
                    className="min-h-[42px] px-4 py-2 bg-emerald-600 text-white font-bold rounded-xl text-xs sm:text-sm hover:bg-emerald-700 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Book Service</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
