import React from 'react';
import { CVData } from '../types';
import { safeMailto, safeUrl } from '../utils/url';
import { Mail, Phone, MapPin, Globe, Heart, Zap, Award, Rocket } from 'lucide-react';

interface TemplateProps {
  data: CVData;
}

export const GradientCreativeTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, experiences, educations, skills } = data;
  const websiteUrl = safeUrl(personalInfo.website);
  const mailtoUrl = safeMailto(personalInfo.email);

  return (
    <div className="bg-white text-slate-800 min-h-full font-sans overflow-hidden">
      {/* Dynamic Header with Gradient */}
      <header className="relative">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-600"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/30 via-transparent to-pink-400/30"></div>
        
        {/* Decorative Elements */}
        <div className="absolute top-4 right-4 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-4 left-4 w-48 h-48 bg-yellow-400/20 rounded-full blur-3xl"></div>

        <div className="relative p-10 lg:p-16">
          {/* Floating Icons */}
          <div className="absolute top-8 left-8 opacity-20">
            <Rocket size={120} className="text-white" />
          </div>
          
          <div className="flex flex-col lg:flex-row gap-8 items-center relative">
            {/* Avatar */}
            <div className="relative">
              {personalInfo.profilePicture ? (
                <div className="w-36 h-36 rounded-full border-4 border-white shadow-2xl overflow-hidden bg-white">
                  <img 
                    src={personalInfo.profilePicture} 
                    alt={personalInfo.fullName}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-36 h-36 rounded-full border-4 border-white shadow-2xl bg-gradient-to-br from-pink-400 to-purple-600 flex items-center justify-center">
                  <Heart size={48} className="text-white" />
                </div>
              )}
              {/* Decorative Ring */}
              <div className="absolute -inset-4 border-4 border-white/30 rounded-full animate-pulse"></div>
            </div>

            {/* Content */}
            <div className="flex-1 text-center lg:text-left text-white">
              <h1 className="text-5xl lg:text-6xl font-black mb-3 drop-shadow-lg">
                {personalInfo.fullName || 'Your Name'}
              </h1>
              <p className="text-2xl lg:text-3xl font-light text-white/90 mb-6 tracking-wide">
                {personalInfo.jobTitle || 'Professional Title'}
              </p>

              {/* Contact Badges */}
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                {personalInfo.email && (
                  <div className="bg-white/20 backdrop-blur-sm px-5 py-2.5 rounded-full text-sm font-medium flex items-center gap-2 hover:bg-white/30 transition-colors">
                    <Mail size={16} />
                    {personalInfo.email}
                  </div>
                )}
                {personalInfo.phone && (
                  <div className="bg-white/20 backdrop-blur-sm px-5 py-2.5 rounded-full text-sm font-medium flex items-center gap-2 hover:bg-white/30 transition-colors">
                    <Phone size={16} />
                    {personalInfo.phone}
                  </div>
                )}
                {personalInfo.location && (
                  <div className="bg-white/20 backdrop-blur-sm px-5 py-2.5 rounded-full text-sm font-medium flex items-center gap-2 hover:bg-white/30 transition-colors">
                    <MapPin size={16} />
                    {personalInfo.location}
                  </div>
                )}
                {personalInfo.website && (
                  <div className="bg-white/20 backdrop-blur-sm px-5 py-2.5 rounded-full text-sm font-medium flex items-center gap-2 hover:bg-white/30 transition-colors">
                    <Globe size={16} />
                    {personalInfo.website}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="p-10 lg:p-16 space-y-12">
        {/* Summary */}
        {personalInfo.summary && (
          <section className="relative">
            <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-pink-500 via-purple-500 to-indigo-600 rounded-full"></div>
            <div className="pl-8">
              <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
                <Zap className="text-pink-500" size={28} />
                <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                  About Me
                </span>
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed whitespace-pre-line">
                {personalInfo.summary}
              </p>
            </div>
          </section>
        )}

        {/* Skills with Gradient Cards */}
        {skills.length > 0 && (
          <section>
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <Award className="text-purple-500" size={28} />
              <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                Skills & Expertise
              </span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {skills.map((skill) => (
                <div 
                  key={skill.id} 
                  className="relative group cursor-pointer"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
                  <div className="relative bg-white border-2 border-slate-100 rounded-2xl p-6 hover:border-pink-200 transition-colors shadow-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-slate-800">{skill.name}</span>
                      <Heart size={16} className="text-pink-500" />
                    </div>
                    <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                      {skill.level}
                    </span>
                    {/* Progress Bar */}
                    <div className="mt-3 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-pink-500 to-purple-600 rounded-full"
                        style={{
                          width: skill.level === 'Expert' ? '100%' : skill.level === 'Intermediate' ? '65%' : '35%'
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {experiences.length > 0 && (
          <section>
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <Rocket className="text-indigo-500" size={28} />
              <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                Experience
              </span>
            </h2>
            <div className="space-y-6">
              {experiences.map((exp) => (
                <div 
                  key={exp.id} 
                  className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border-l-4 border-transparent hover:border-pink-500"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                        {exp.position}
                      </h3>
                      <div className="text-lg text-slate-600 font-semibold mt-1">{exp.company}</div>
                    </div>
                    <span className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-bold">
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
          <section>
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <Award className="text-cyan-500" size={28} />
              <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                Education
              </span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {educations.map((edu) => (
                <div 
                  key={edu.id}
                  className="relative bg-gradient-to-br from-cyan-50 to-purple-50 rounded-2xl p-8 border border-cyan-100 hover:border-cyan-300 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-gradient-to-br from-cyan-500 to-purple-600 text-white p-4 rounded-2xl">
                      <Award size={28} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-slate-800 mb-2">{edu.degree}</h3>
                      <p className="text-cyan-600 font-semibold text-lg">{edu.school}</p>
                      <div className="mt-3 inline-flex items-center gap-2 bg-white px-3 py-1 rounded-full text-sm text-slate-600">
                        <span>{edu.startDate} — {edu.current ? 'Present' : edu.endDate}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Footer CTA */}
        <section className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 rounded-3xl"></div>
          <div className="relative p-10 text-center text-white">
            <h3 className="text-3xl font-black mb-3">Let's Work Together!</h3>
            <p className="text-lg text-white/90 mb-6">
              Interested in my profile? Let's connect and discuss opportunities.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a 
                href={mailtoUrl ?? 'mailto:email@example.com'}
                className="bg-white text-purple-600 px-8 py-3 rounded-full font-bold hover:bg-opacity-90 transition-colors shadow-lg"
              >
                Get in Touch
              </a>
              <a 
                href={websiteUrl ?? '#'}
                target={websiteUrl ? '_blank' : undefined}
                rel={websiteUrl ? 'noopener noreferrer' : undefined}
                className="bg-white/20 backdrop-blur text-white px-8 py-3 rounded-full font-bold hover:bg-white/30 transition-colors border-2 border-white/50"
              >
                View Portfolio
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
