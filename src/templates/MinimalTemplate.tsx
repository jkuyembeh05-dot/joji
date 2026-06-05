import React from 'react';
import { CVData } from '../types';

interface TemplateProps {
  data: CVData;
}

export const MinimalTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div className="bg-white text-gray-700 p-12 min-h-full font-light tracking-tight">
      <header className="mb-12">
        <h1 className="text-3xl font-light text-gray-900 mb-2">
          {data.personalInfo.fullName || 'Your Name'}
        </h1>
        <div className="text-sm flex gap-4 text-gray-500">
          {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
          {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
          {data.personalInfo.location && <span>{data.personalInfo.location}</span>}
        </div>
      </header>

      <div className="flex flex-col gap-10">
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 mb-4">
            About
          </h2>
          <p className="text-sm leading-relaxed max-w-2xl">
            {data.personalInfo.summary}
          </p>
        </section>

        <section>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 mb-4">
            Experience
          </h2>
          <div className="flex flex-col gap-8">
            {data.experiences.map((exp) => (
              <div key={exp.id} className="grid grid-cols-4 gap-4">
                <div className="text-xs text-gray-400 pt-1">
                  {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                </div>
                <div className="col-span-3">
                  <h3 className="text-sm font-medium text-gray-900">{exp.position}</h3>
                  <div className="text-sm text-gray-500 mb-2">{exp.company}</div>
                  <p className="text-xs leading-relaxed text-gray-600 whitespace-pre-line">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 mb-4">
            Education
          </h2>
          <div className="flex flex-col gap-6">
            {data.educations.map((edu) => (
              <div key={edu.id} className="grid grid-cols-4 gap-4">
                <div className="text-xs text-gray-400 pt-1">
                  {edu.startDate} — {edu.current ? 'Present' : edu.endDate}
                </div>
                <div className="col-span-3">
                  <h3 className="text-sm font-medium text-gray-900">{edu.degree}</h3>
                  <div className="text-sm text-gray-500">{edu.school}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 mb-4">
            Skills
          </h2>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {data.skills.map((skill) => (
              <div key={skill.id} className="text-xs">
                <span className="font-medium text-gray-900">{skill.name}</span>
                <span className="text-gray-400 ml-1">{skill.level}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
