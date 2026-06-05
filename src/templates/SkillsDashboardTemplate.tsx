import React from 'react';
import { CVData } from '../types';
import { Mail, Phone, MapPin, Globe, Star, TrendingUp, Award } from 'lucide-react';

interface TemplateProps {
  data: CVData;
}

export const SkillsDashboardTemplate: React.FC<TemplateProps> = ({ data }) => {
  const { personalInfo, experiences, educations, skills } = data;

  const getSkillPercentage = (level: string) => {
    switch (level) {
      case 'Expert': return 95;
      case 'Intermediate': return 70;
      case 'Beginner': return 40;
      default: return 50;
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white min-h-full font-sans">
      {/* Header with Stats */}
      <header className="p-10 border-b border-slate-700">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-4xl font-black mb-2 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              {personalInfo.fullName || 'Your Name'}
            </h1>
            <p className="text-xl text-blue-400 font-semibold uppercase tracking-wider">
              {personalInfo.jobTitle || 'Professional Title'}
            </p>
          </div>
          
          {/* Stats Cards */}
          <div className="flex gap-4">
            <div className="bg-slate-700/50 backdrop-blur px-6 py-4 rounded-xl border border-slate-600">
              <div className="text-3xl font-black text-blue-400">{experiences.length}</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider">Experience</div>
            </div>
            <div className="bg-slate-700/50 backdrop-blur px-6 py-4 rounded-xl border border-slate-600">
              <div className="text-3xl font-black text-emerald-400">{educations.length}</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider">Education</div>
            </div>
            <div className="bg-slate-700/50 backdrop-blur px-6 py-4 rounded-xl border border-slate-600">
              <div className="text-3xl font-black text-amber-400">{skills.length}</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider">Skills</div>
            </div>
          </div>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {personalInfo.email && (
            <div className="bg-slate-700/30 p-3 rounded-lg flex items-center gap-2">
              <Mail size={18} className="text-blue-400" />
              <span className="text-sm text-slate-300 truncate">{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="bg-slate-700/30 p-3 rounded-lg flex items-center gap-2">
              <Phone size={18} className="text-blue-400" />
              <span className="text-sm text-slate-300">{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.location && (
            <div className="bg-slate-700/30 p-3 rounded-lg flex items-center gap-2">
              <MapPin size={18} className="text-blue-400" />
              <span className="text-sm text-slate-300">{personalInfo.location}</span>
            </div>
          )}
          {personalInfo.website && (
            <div className="bg-slate-700/30 p-3 rounded-lg flex items-center gap-2">
              <Globe size={18} className="text-blue-400" />
              <span className="text-sm text-slate-300 truncate">{personalInfo.website}</span>
            </div>
          )}
        </div>
      </header>

      <main className="p-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Skills Dashboard */}
        <div className="lg:col-span-1 space-y-6">
          {/* Skills Chart */}
          <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 border border-slate-700">
            <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
              <Star className="text-amber-400" size={20} />
              Skills Proficiency
            </h2>
            <div className="space-y-4">
              {skills.map((skill) => (
                <div key={skill.id}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-semibold text-slate-200">{skill.name}</span>
                    <span className="text-blue-400 font-bold">{getSkillPercentage(skill.level)}%</span>
                  </div>
                  <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full transition-all duration-500"
                      style={{ width: `${getSkillPercentage(skill.level)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          {educations.length > 0 && (
            <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 border border-slate-700">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Award className="text-emerald-400" size={20} />
                Education
              </h2>
              <div className="space-y-4">
                {educations.map((edu) => (
                  <div key={edu.id} className="border-l-2 border-emerald-500 pl-4">
                    <h3 className="font-bold text-slate-200">{edu.degree}</h3>
                    <p className="text-sm text-emerald-400">{edu.school}</p>
                    <p className="text-xs text-slate-500 mt-1">
                      {edu.startDate} — {edu.current ? 'Present' : edu.endDate}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Experience & Summary */}
        <div className="lg:col-span-2 space-y-6">
          {/* Summary */}
          {personalInfo.summary && (
            <div className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-2xl p-6 border border-blue-500/30">
              <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
                <TrendingUp className="text-blue-400" size={20} />
                Professional Summary
              </h2>
              <p className="text-slate-300 leading-relaxed whitespace-pre-line">
                {personalInfo.summary}
              </p>
            </div>
          )}

          {/* Experience */}
          <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 border border-slate-700">
            <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
              <Star className="text-blue-400" size={20} />
              Work Experience
            </h2>
            <div className="space-y-6">
              {experiences.map((exp) => (
                <div key={exp.id} className="relative pl-6 border-l-2 border-slate-600 hover:border-blue-500 transition-colors">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-slate-700 border-2 border-slate-600 rounded-full"></div>
                  <div className="mb-2">
                    <h3 className="font-bold text-slate-200 text-lg">{exp.position}</h3>
                    <div className="text-blue-400 font-semibold">{exp.company}</div>
                    <div className="text-xs text-slate-500 mt-1">
                      {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                    </div>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed whitespace-pre-line">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
