import React from 'react';
import { TemplateProps } from '../types';
import { formatDateRange, getContactItems, skillLevelWidth } from '../lib/cvFormat';

export const ProfessionalTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div className="bg-white text-gray-800 min-h-full font-serif flex">
      <div className="w-1/3 bg-slate-800 text-white p-8 flex flex-col gap-8">
        <div>
          <h1 className="text-2xl font-bold mb-1">{data.personalInfo.fullName || 'Your Name'}</h1>
          <p className="text-slate-300 text-sm uppercase tracking-wide">
            {data.personalInfo.jobTitle || 'Job Title'}
          </p>
        </div>

        <section>
          <h2 className="text-sm font-bold uppercase tracking-wider border-b border-slate-600 mb-3 pb-1">
            Contact
          </h2>
          <div className="flex flex-col gap-2 text-xs text-slate-300">
            {getContactItems(data.personalInfo).map(({ key, value }) => (
              <div key={key}>{value}</div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-sm font-bold uppercase tracking-wider border-b border-slate-600 mb-3 pb-1">
            Education
          </h2>
          <div className="flex flex-col gap-4">
            {data.educations.map((edu) => (
              <div key={edu.id}>
                <div className="font-bold text-sm">{edu.degree}</div>
                <div className="text-slate-300 text-xs mt-0.5">{edu.school}</div>
                <div className="text-slate-400 text-[10px] mt-1">
                  {formatDateRange(edu.startDate, edu.endDate, edu.current)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-sm font-bold uppercase tracking-wider border-b border-slate-600 mb-3 pb-1">
            Skills
          </h2>
          <div className="flex flex-col gap-2">
            {data.skills.map((skill) => (
              <div key={skill.id} className="text-xs">
                <div className="flex justify-between mb-1">
                  <span>{skill.name}</span>
                </div>
                <div className="w-full bg-slate-700 h-1 rounded-full overflow-hidden">
                  <div className="bg-blue-400 h-full" style={{ width: skillLevelWidth(skill.level) }} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="w-2/3 p-10 flex flex-col gap-8">
        <section>
          <h2 className="text-lg font-bold uppercase border-b-2 border-slate-800 mb-4 pb-1">
            Profile
          </h2>
          <p className="text-sm leading-relaxed whitespace-pre-line text-gray-600">
            {data.personalInfo.summary}
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold uppercase border-b-2 border-slate-800 mb-4 pb-1">
            Work Experience
          </h2>
          <div className="flex flex-col gap-6">
            {data.experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-gray-900">{exp.position}</h3>
                  <span className="text-xs font-bold text-gray-500 italic">
                    {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                  </span>
                </div>
                <div className="text-sm font-semibold text-gray-700 mb-2 italic">
                  {exp.company}
                </div>
                <p className="text-sm text-gray-600 whitespace-pre-line leading-relaxed">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
