import React from 'react';
import { CVData } from '../types';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

interface TemplateProps {
  data: CVData;
}

export const TimelineTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, experiences, educations, skills } = data;

  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 text-slate-800 min-h-full font-sans">
      {/* Header */}
      <header className="bg-white border-b-4 border-blue-600 px-10 py-12">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-5xl font-black text-slate-900 mb-3 tracking-tight">
            {personalInfo.fullName || 'Your Name'}
          </h1>
          <p className="text-xl text-blue-600 font-bold uppercase tracking-widest mb-6">
            {personalInfo.jobTitle || 'Professional Title'}
          </p>
          
          {/* Contact Info */}
          <div className="flex flex-wrap gap-6 text-sm text-slate-600">
            {personalInfo.email && (
              <span className="flex items-center gap-2">
                <Mail size={16} className="text-blue-600" />
                {personalInfo.email}
              </span>
            )}
            {personalInfo.phone && (
              <span className="flex items-center gap-2">
                <Phone size={16} className="text-blue-600" />
                {personalInfo.phone}
              </span>
            )}
            {personalInfo.location && (
              <span className="flex items-center gap-2">
                <MapPin size={16} className="text-blue-600" />
                {personalInfo.location}
              </span>
            )}
            {personalInfo.website && (
              <span className="flex items-center gap-2">
                <Globe size={16} className="text-blue-600" />
                {personalInfo.website}
              </span>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-10 py-12">
        {/* Skills Overview */}
        {skills.length > 0 && (
          <section className="mb-12 bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-black text-slate-800 mb-6 flex items-center gap-3">
              <span className="w-10 h-1 bg-blue-600 rounded"></span>
              Core Competencies
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {skills.map((skill) => (
                <div key={skill.id} className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <span className="font-semibold text-slate-700">{skill.name}</span>
                  <span className="text-xs text-slate-400">• {skill.level}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Timeline Experience */}
        <section className="mb-12">
          <h2 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
            <span className="w-10 h-1 bg-blue-600 rounded"></span>
            Professional Journey
          </h2>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 via-blue-400 to-slate-200"></div>
            
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={exp.id} className="relative pl-12">
                  {/* Timeline Dot */}
                  <div className={`absolute left-1 top-2 w-6 h-6 rounded-full border-4 border-white shadow-lg ${
                    index === 0 ? 'bg-blue-600' : 'bg-slate-300'
                  }`}></div>
                  
                  <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold text-slate-900">{exp.position}</h3>
                      <span className="text-xs font-bold text-white bg-blue-600 px-3 py-1 rounded-full">
                        {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                      </span>
                    </div>
                    <div className="text-blue-600 font-semibold mb-3">{exp.company}</div>
                    <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education Timeline */}
        {educations.length > 0 && (
          <section>
            <h2 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
              <span className="w-10 h-1 bg-blue-600 rounded"></span>
              Academic Background
            </h2>
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-600 via-emerald-400 to-slate-200"></div>
              
              <div className="space-y-6">
                {educations.map((edu, index) => (
                  <div key={edu.id} className="relative pl-12">
                    {/* Timeline Dot */}
                    <div className={`absolute left-1 top-2 w-6 h-6 rounded-full border-4 border-white shadow-lg ${
                      index === 0 ? 'bg-emerald-600' : 'bg-slate-300'
                    }`}></div>
                    
                    <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-bold text-slate-900">{edu.degree}</h3>
                        <span className="text-xs font-bold text-white bg-emerald-600 px-3 py-1 rounded-full">
                          {edu.startDate} — {edu.current ? 'Present' : edu.endDate}
                        </span>
                      </div>
                      <div className="text-emerald-600 font-semibold">{edu.school}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Summary */}
        {personalInfo.summary && (
          <section className="mt-12 bg-slate-800 text-white rounded-2xl p-8">
            <h2 className="text-2xl font-black mb-4">About Me</h2>
            <p className="text-slate-300 leading-relaxed whitespace-pre-line">
              {personalInfo.summary}
            </p>
          </section>
        )}
      </main>
    </div>
  );
};
