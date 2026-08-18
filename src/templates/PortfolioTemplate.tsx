import React from 'react';
import { CVData } from '../types';
import { safeMailto, safeUrl } from '../utils/url';
import { Mail, Phone, MapPin, Globe, Github, Linkedin, ExternalLink, Camera, Code, Palette, Database } from 'lucide-react';

interface TemplateProps {
  data: CVData;
}

export const PortfolioTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, experiences, educations, skills } = data;
  const websiteUrl = safeUrl(personalInfo.website);
  const mailtoUrl = safeMailto(personalInfo.email);

  // Category icons mapping
  const getCategoryIcon = (index: number) => {
    const icons = [Code, Palette, Database, Camera];
    const Icon = icons[index % icons.length];
    return <Icon size={20} />;
  };

  return (
    <div className="bg-white text-slate-800 min-h-full font-sans">
      {/* Creative Header */}
      <header className="relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 border-4 border-white rounded-full"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 border-4 border-white rounded-full"></div>
          <div className="absolute top-1/2 left-1/3 w-24 h-24 border-4 border-white rounded-full"></div>
        </div>
        
        <div className="relative p-10 lg:p-16">
          <div className="flex flex-col lg:flex-row gap-8 items-center">
            {/* Profile Picture */}
            <div className="relative">
              {personalInfo.profilePicture ? (
                <div className="w-40 h-40 rounded-full border-4 border-white shadow-2xl overflow-hidden">
                  <img 
                    src={personalInfo.profilePicture} 
                    alt={personalInfo.fullName}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-40 h-40 rounded-full border-4 border-white shadow-2xl bg-white/20 flex items-center justify-center">
                  <Camera size={48} className="text-white/60" />
                </div>
              )}
              {/* Status Badge */}
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-emerald-500 text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg">
                Available for Work
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 text-center lg:text-left text-white">
              <h1 className="text-5xl font-black mb-2 tracking-tight">
                {personalInfo.fullName || 'Your Name'}
              </h1>
              <p className="text-2xl font-light text-white/90 mb-4">
                {personalInfo.jobTitle || 'Professional Title'}
              </p>
              
              {/* Contact Icons */}
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                {personalInfo.email && (
                  mailtoUrl ? (
                    <a href={mailtoUrl} className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full hover:bg-white/20 transition-colors">
                      <Mail size={16} />
                      <span className="text-sm">{personalInfo.email}</span>
                    </a>
                  ) : (
                    <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                      <Mail size={16} />
                      <span className="text-sm">{personalInfo.email}</span>
                    </div>
                  )
                )}
                {personalInfo.phone && (
                  <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                    <Phone size={16} />
                    <span className="text-sm">{personalInfo.phone}</span>
                  </div>
                )}
                {personalInfo.location && (
                  <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                    <MapPin size={16} />
                    <span className="text-sm">{personalInfo.location}</span>
                  </div>
                )}
                {websiteUrl && (
                  <a href={websiteUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full hover:bg-white/20 transition-colors">
                    <Globe size={16} />
                    <span className="text-sm">Portfolio</span>
                  </a>
                )}
              </div>
            </div>

            {/* QR Code Placeholder */}
            <div className="hidden lg:block">
              <div className="w-32 h-32 bg-white rounded-xl shadow-2xl flex items-center justify-center">
                <div className="text-center">
                  <ExternalLink size={32} className="text-violet-600 mx-auto mb-2" />
                  <span className="text-xs font-bold text-slate-600">QR Code</span>
                  <span className="block text-[10px] text-slate-400">Scan for Portfolio</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="p-10 lg:p-16">
        {/* Summary */}
        {personalInfo.summary && (
          <section className="mb-12 bg-gradient-to-r from-violet-50 to-purple-50 rounded-2xl p-8 border border-violet-100">
            <h2 className="text-2xl font-bold text-violet-900 mb-4">About Me</h2>
            <p className="text-slate-700 leading-relaxed whitespace-pre-line text-lg">
              {personalInfo.summary}
            </p>
          </section>
        )}

        {/* Skills Grid */}
        {skills.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Skills & Expertise</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {skills.map((skill, index) => (
                <div key={skill.id} className="bg-gradient-to-br from-violet-500 to-purple-600 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-white/20 p-2 rounded-lg">
                      {getCategoryIcon(index)}
                    </div>
                  </div>
                  <h3 className="font-bold mb-1">{skill.name}</h3>
                  <span className="text-xs text-white/80">{skill.level}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {experiences.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Work Experience</h2>
            <div className="space-y-6">
              {experiences.map((exp) => (
                <div key={exp.id} className="bg-white border-2 border-slate-100 rounded-2xl p-8 hover:border-violet-200 transition-colors shadow-md">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">{exp.position}</h3>
                      <div className="text-violet-600 font-semibold text-lg">{exp.company}</div>
                    </div>
                    <span className="bg-violet-100 text-violet-700 px-4 py-2 rounded-full text-sm font-bold">
                      {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                    </span>
                  </div>
                  <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {educations.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Education</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {educations.map((edu) => (
                <div key={edu.id} className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-2xl p-6 border border-purple-100">
                  <div className="flex items-start gap-4">
                    <div className="bg-violet-600 text-white p-3 rounded-xl">
                      <Palette size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-slate-900 text-lg mb-1">{edu.degree}</h3>
                      <p className="text-violet-600 font-semibold">{edu.school}</p>
                      <p className="text-sm text-slate-500 mt-2">
                        {edu.startDate} — {edu.current ? 'Present' : edu.endDate}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Portfolio Links */}
        <section className="bg-gradient-to-r from-slate-900 to-violet-900 rounded-2xl p-8 text-white">
          <h2 className="text-2xl font-bold mb-6">Connect With Me</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a href="#" className="flex items-center gap-3 bg-white/10 p-4 rounded-xl hover:bg-white/20 transition-colors">
              <Github size={24} />
              <div>
                <div className="font-bold">GitHub</div>
                <div className="text-sm text-white/70">View my code</div>
              </div>
            </a>
            <a href="#" className="flex items-center gap-3 bg-white/10 p-4 rounded-xl hover:bg-white/20 transition-colors">
              <Linkedin size={24} />
              <div>
                <div className="font-bold">LinkedIn</div>
                <div className="text-sm text-white/70">Let's connect</div>
              </div>
            </a>
            <a href="#" className="flex items-center gap-3 bg-white/10 p-4 rounded-xl hover:bg-white/20 transition-colors">
              <Globe size={24} />
              <div>
                <div className="font-bold">Website</div>
                <div className="text-sm text-white/70">My portfolio</div>
              </div>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
};
