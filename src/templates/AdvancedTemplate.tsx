import React from 'react';
import { CVData } from '../types';
import { Mail, Phone, MapPin, Globe, Briefcase, User } from 'lucide-react';

interface TemplateProps {
  data: CVData;
}

export const AdvancedTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, experiences, educations, skills } = data;

  return (
    <div className="bg-white text-slate-800 min-h-full font-sans flex flex-col">
      {/* Top Header with Profile Picture */}
      <div className="bg-slate-900 text-white p-10 flex items-center gap-8">
        {personalInfo.profilePicture ? (
          <div className="w-32 h-32 rounded-full border-4 border-slate-700 overflow-hidden flex-shrink-0 shadow-xl">
            <img 
              src={personalInfo.profilePicture} 
              alt={personalInfo.fullName} 
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="w-32 h-32 rounded-full border-4 border-slate-700 bg-slate-800 flex items-center justify-center flex-shrink-0 shadow-xl">
            <User size={64} className="text-slate-600" />
          </div>
        )}
        <div className="flex-1">
          <h1 className="text-4xl font-black uppercase tracking-tighter mb-1">
            {personalInfo.fullName || 'Your Name'}
          </h1>
          <p className="text-xl text-blue-400 font-bold uppercase tracking-widest">
            {personalInfo.jobTitle || 'Job Title'}
          </p>
        </div>
      </div>

      <div className="flex flex-1">
        {/* Sidebar */}
        <div className="w-1/3 bg-slate-50 border-r border-slate-200 p-8 flex flex-col gap-10">
          <section>
            <h2 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-blue-500"></span>
              Contact
            </h2>
            <div className="flex flex-col gap-3 text-sm">
              {personalInfo.phone && (
                <div className="flex items-center gap-3">
                  <div className="bg-slate-200 p-1.5 rounded-full text-slate-600"><Phone size={14} /></div>
                  <span className="font-medium">{personalInfo.phone}</span>
                </div>
              )}
              {personalInfo.email && (
                <div className="flex items-center gap-3">
                  <div className="bg-slate-200 p-1.5 rounded-full text-slate-600"><Mail size={14} /></div>
                  <span className="font-medium truncate">{personalInfo.email}</span>
                </div>
              )}
              {personalInfo.location && (
                <div className="flex items-center gap-3">
                  <div className="bg-slate-200 p-1.5 rounded-full text-slate-600"><MapPin size={14} /></div>
                  <span className="font-medium">{personalInfo.location}</span>
                </div>
              )}
              {personalInfo.website && (
                <div className="flex items-center gap-3">
                  <div className="bg-slate-200 p-1.5 rounded-full text-slate-600"><Globe size={14} /></div>
                  <span className="font-medium truncate">{personalInfo.website}</span>
                </div>
              )}
            </div>
          </section>

          <section>
            <h2 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-blue-500"></span>
              Education
            </h2>
            <div className="flex flex-col gap-6">
              {educations.map((edu) => (
                <div key={edu.id}>
                  <div className="font-bold text-slate-800 text-sm leading-tight">{edu.degree}</div>
                  <div className="text-blue-600 text-xs font-bold mt-1 uppercase tracking-wider">{edu.school}</div>
                  <div className="text-slate-500 text-[10px] mt-1 font-bold">
                    {edu.startDate} — {edu.current ? 'PRESENT' : edu.endDate}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-blue-500"></span>
              Expertise
            </h2>
            <div className="flex flex-col gap-3">
              {skills.map((skill) => (
                <div key={skill.id}>
                  <div className="flex justify-between text-xs font-bold mb-1.5">
                    <span>{skill.name}</span>
                    <span className="text-blue-600 uppercase text-[10px]">{skill.level}</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-slate-800 transition-all duration-500" 
                      style={{ 
                        width: skill.level === 'Expert' ? '100%' : skill.level === 'Intermediate' ? '65%' : '35%' 
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Main Content */}
        <div className="w-2/3 p-10 flex flex-col gap-10">
          <section>
            <h2 className="text-xl font-black uppercase tracking-tighter mb-4 flex items-center gap-3">
              <User className="text-blue-500" size={24} />
              Profile
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 border-l-4 border-slate-100 pl-4 italic">
              {personalInfo.summary}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black uppercase tracking-tighter mb-6 flex items-center gap-3">
              <Briefcase className="text-blue-500" size={24} />
              Work Experience
            </h2>
            <div className="flex flex-col gap-8 relative">
              <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-slate-100"></div>
              {experiences.map((exp) => (
                <div key={exp.id} className="relative pl-10">
                  <div className="absolute left-[13px] top-1.5 w-2.5 h-2.5 rounded-full bg-blue-500 border-4 border-white ring-1 ring-blue-500"></div>
                  <div className="flex flex-col">
                    <div className="flex justify-between items-start">
                      <h3 className="font-black text-slate-800 uppercase tracking-tight">{exp.position}</h3>
                      <span className="text-[10px] font-black text-slate-400 bg-slate-50 px-2 py-1 rounded-full ring-1 ring-slate-200">
                        {exp.startDate} — {exp.current ? 'PRESENT' : exp.endDate}
                      </span>
                    </div>
                    <div className="text-blue-600 font-bold text-xs uppercase tracking-wider mb-3">{exp.company}</div>
                    <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Footer Decoration */}
      <div className="h-4 bg-slate-900 flex">
        <div className="w-1/3 bg-blue-500 h-full"></div>
        <div className="flex-1"></div>
      </div>
    </div>
  );
};
