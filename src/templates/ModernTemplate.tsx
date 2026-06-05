import React from 'react';
import { CVData } from '../types';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

interface TemplateProps {
  data: CVData;
}

export const ModernTemplate: React.FC<TemplateProps> = ({ data }) => {
  return (
    <div className="bg-white text-gray-800 p-8 min-h-full font-sans">
      <header className="border-b-4 border-blue-600 pb-6 mb-8">
        <h1 className="text-4xl font-bold text-gray-900 uppercase tracking-wider mb-2">
          {data.personalInfo.fullName || 'Your Name'}
        </h1>
        <p className="text-xl text-blue-600 font-semibold mb-4">
          {data.personalInfo.jobTitle || 'Job Title'}
        </p>
        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
          {data.personalInfo.email && (
            <span className="flex items-center gap-1">
              <Mail size={14} /> {data.personalInfo.email}
            </span>
          )}
          {data.personalInfo.phone && (
            <span className="flex items-center gap-1">
              <Phone size={14} /> {data.personalInfo.phone}
            </span>
          )}
          {data.personalInfo.location && (
            <span className="flex items-center gap-1">
              <MapPin size={14} /> {data.personalInfo.location}
            </span>
          )}
          {data.personalInfo.website && (
            <span className="flex items-center gap-1">
              <Globe size={14} /> {data.personalInfo.website}
            </span>
          )}
        </div>
      </header>

      <div className="grid grid-cols-3 gap-8">
        <div className="col-span-2 flex flex-col gap-8">
          <section>
            <h2 className="text-lg font-bold text-blue-600 uppercase border-b border-gray-200 mb-3 pb-1">
              Professional Summary
            </h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {data.personalInfo.summary}
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-blue-600 uppercase border-b border-gray-200 mb-3 pb-1">
              Experience
            </h2>
            <div className="flex flex-col gap-6">
              {data.experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-gray-900">{exp.position}</h3>
                    <span className="text-sm font-medium text-gray-500">
                      {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    </span>
                  </div>
                  <div className="text-blue-600 font-medium mb-2">{exp.company}</div>
                  <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="flex flex-col gap-8">
          <section>
            <h2 className="text-lg font-bold text-blue-600 uppercase border-b border-gray-200 mb-3 pb-1">
              Education
            </h2>
            <div className="flex flex-col gap-4">
              {data.educations.map((edu) => (
                <div key={edu.id}>
                  <h3 className="font-bold text-gray-900 text-sm">{edu.degree}</h3>
                  <div className="text-blue-600 text-sm font-medium">{edu.school}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    {edu.startDate} - {edu.current ? 'Present' : edu.endDate}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-blue-600 uppercase border-b border-gray-200 mb-3 pb-1">
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill) => (
                <span
                  key={skill.id}
                  className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded border border-gray-200"
                >
                  {skill.name} • <span className="text-gray-500">{skill.level}</span>
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
