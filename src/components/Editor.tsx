import React, { useRef } from 'react';
import { CVData, Experience, Education, Skill } from '../types';
import { Trash2, Upload, X, User, Briefcase, GraduationCap, Award } from 'lucide-react';
import { EmptyState, Field, Input, SectionHeader, TextArea } from './ui';
import {
  createEducation,
  createExperience,
  createSkill,
  withItemAdded,
  withItemRemoved,
  withItemUpdated,
  withPersonalInfo,
} from '../lib/cvData';

interface EditorProps {
  data: CVData;
  onChange: (data: CVData) => void;
}

export const Editor: React.FC<EditorProps> = ({ data, onChange }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePersonalInfoChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    onChange(withPersonalInfo(data, { [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange(withPersonalInfo(data, { profilePicture: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeProfilePicture = () => {
    onChange(withPersonalInfo(data, { profilePicture: undefined }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const addExperience = () => {
    onChange({ ...data, experiences: withItemAdded(data.experiences, createExperience()) });
  };

  const updateExperience = (id: string, patch: Partial<Experience>) => {
    onChange({ ...data, experiences: withItemUpdated(data.experiences, id, patch) });
  };

  const removeExperience = (id: string) => {
    onChange({ ...data, experiences: withItemRemoved(data.experiences, id) });
  };

  const addEducation = () => {
    onChange({ ...data, educations: withItemAdded(data.educations, createEducation()) });
  };

  const updateEducation = (id: string, patch: Partial<Education>) => {
    onChange({ ...data, educations: withItemUpdated(data.educations, id, patch) });
  };

  const removeEducation = (id: string) => {
    onChange({ ...data, educations: withItemRemoved(data.educations, id) });
  };

  const addSkill = () => {
    onChange({ ...data, skills: withItemAdded(data.skills, createSkill()) });
  };

  const updateSkill = (id: string, patch: Partial<Skill>) => {
    onChange({ ...data, skills: withItemUpdated(data.skills, id, patch) });
  };

  const removeSkill = (id: string) => {
    onChange({ ...data, skills: withItemRemoved(data.skills, id) });
  };

  return (
    <div className="flex flex-col gap-8 lg:gap-12 pb-12">
      <section>
        <SectionHeader icon={User} title="Personal Information" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
          <div className="col-span-1 md:col-span-2 flex flex-col sm:flex-row items-center gap-4 lg:gap-6 p-4 bg-slate-50 rounded-xl border border-slate-200">
            <div className="relative">
              {data.personalInfo.profilePicture ? (
                <div className="relative group">
                  <img 
                    src={data.personalInfo.profilePicture} 
                    alt="Profile" 
                    className="w-24 h-24 rounded-2xl object-cover ring-4 ring-white shadow-md"
                  />
                  <button
                    onClick={removeProfilePicture}
                    className="absolute -top-2 -right-2 bg-slate-900 text-white rounded-full p-1.5 shadow-lg hover:bg-red-500 transition-all"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-24 h-24 rounded-2xl border-2 border-dashed border-slate-300 bg-white flex flex-col items-center justify-center text-slate-400 hover:border-blue-500 hover:text-blue-500 hover:bg-blue-50 transition-all group"
                >
                  <Upload size={24} className="group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] mt-2 font-bold uppercase tracking-wider">Photo</span>
                </button>
              )}
            </div>
            <div className="flex-1">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />
              <h3 className="text-sm font-bold text-slate-800 mb-1">Profile Photo</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Add a professional photo. Recommended: Square, high-res JPG or PNG.
              </p>
            </div>
          </div>

          <Field label="Full Name" className="col-span-1 md:col-span-2" labelClassName="mb-1.5">
            <Input
              name="fullName"
              placeholder="e.g. John Doe"
              value={data.personalInfo.fullName}
              onChange={handlePersonalInfoChange}
            />
          </Field>

          <Field label="Job Title" className="col-span-1 md:col-span-2" labelClassName="mb-1.5">
            <Input
              name="jobTitle"
              placeholder="e.g. Senior Software Engineer"
              value={data.personalInfo.jobTitle}
              onChange={handlePersonalInfoChange}
            />
          </Field>

          <Field label="Email" labelClassName="mb-1.5">
            <Input
              type="email"
              name="email"
              placeholder="john@example.com"
              value={data.personalInfo.email}
              onChange={handlePersonalInfoChange}
            />
          </Field>

          <Field label="Phone" labelClassName="mb-1.5">
            <Input
              name="phone"
              placeholder="+1 234 567 890"
              value={data.personalInfo.phone}
              onChange={handlePersonalInfoChange}
            />
          </Field>

          <Field label="Location" labelClassName="mb-1.5">
            <Input
              name="location"
              placeholder="New York, USA"
              value={data.personalInfo.location}
              onChange={handlePersonalInfoChange}
            />
          </Field>

          <Field label="Website" labelClassName="mb-1.5">
            <Input
              name="website"
              placeholder="portfolio.com"
              value={data.personalInfo.website}
              onChange={handlePersonalInfoChange}
            />
          </Field>

          <Field
            label="Professional Summary"
            className="col-span-1 md:col-span-2"
            labelClassName="mb-1.5"
          >
            <TextArea
              name="summary"
              placeholder="Write a brief overview of your professional background and key achievements..."
              value={data.personalInfo.summary}
              onChange={handlePersonalInfoChange}
            />
          </Field>
        </div>
      </section>

      <section>
        <SectionHeader icon={Briefcase} title="Experience" onAdd={addExperience} />
        <div className="flex flex-col gap-6">
          {data.experiences.map((exp) => (
            <div key={exp.id} className="p-5 bg-white border border-slate-200 rounded-xl relative hover:border-blue-200 transition-colors group">
              <button
                onClick={() => removeExperience(exp.id)}
                className="absolute top-4 right-4 text-slate-300 hover:text-red-500 transition-colors"
              >
                <Trash2 size={18} />
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-8">
                <Field label="Company" className="col-span-1 md:col-span-2">
                  <Input
                    placeholder="Company Name"
                    value={exp.company}
                    onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                  />
                </Field>
                <Field label="Position">
                  <Input
                    placeholder="e.g. UI Designer"
                    value={exp.position}
                    onChange={(e) => updateExperience(exp.id, { position: e.target.value })}
                  />
                </Field>
                <div className="flex gap-2">
                  <Field label="Start" className="flex-1">
                    <Input
                      placeholder="MM/YY"
                      value={exp.startDate}
                      onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                    />
                  </Field>
                  <Field label="End" className="flex-1">
                    <Input
                      placeholder="MM/YY"
                      value={exp.endDate}
                      disabled={exp.current}
                      onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                    />
                  </Field>
                </div>
                <label className="flex items-center gap-2 col-span-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={exp.current}
                    onChange={(e) => updateExperience(exp.id, { current: e.target.checked })}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-xs font-bold text-slate-600">I currently work here</span>
                </label>
                <Field label="Description" className="col-span-2">
                  <TextArea
                    placeholder="Key responsibilities and achievements..."
                    value={exp.description}
                    onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
                  />
                </Field>
              </div>
            </div>
          ))}
          {data.experiences.length === 0 && (
            <EmptyState icon={Briefcase} message="No experience added yet" />
          )}
        </div>
      </section>

      <section>
        <SectionHeader icon={GraduationCap} title="Education" onAdd={addEducation} />
        <div className="flex flex-col gap-6">
          {data.educations.map((edu) => (
            <div key={edu.id} className="p-5 bg-white border border-slate-200 rounded-xl relative hover:border-blue-200 transition-colors group">
              <button
                onClick={() => removeEducation(edu.id)}
                className="absolute top-4 right-4 text-slate-300 hover:text-red-500 transition-colors"
              >
                <Trash2 size={18} />
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-8">
                <Field label="School / University" className="col-span-1 md:col-span-2">
                  <Input
                    placeholder="University Name"
                    value={edu.school}
                    onChange={(e) => updateEducation(edu.id, { school: e.target.value })}
                  />
                </Field>
                <Field label="Degree" className="col-span-1 md:col-span-2">
                  <Input
                    placeholder="e.g. Bachelor of Design"
                    value={edu.degree}
                    onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                  />
                </Field>
                <div className="flex gap-2">
                  <Field label="Start" className="flex-1">
                    <Input
                      placeholder="YYYY"
                      value={edu.startDate}
                      onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })}
                    />
                  </Field>
                  <Field label="End" className="flex-1">
                    <Input
                      placeholder="YYYY"
                      value={edu.endDate}
                      disabled={edu.current}
                      onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })}
                    />
                  </Field>
                </div>
                <label className="flex items-center gap-2 col-span-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={edu.current}
                    onChange={(e) => updateEducation(edu.id, { current: e.target.checked })}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-xs font-bold text-slate-600">Currently studying</span>
                </label>
              </div>
            </div>
          ))}
          {data.educations.length === 0 && (
            <EmptyState icon={GraduationCap} message="No education added yet" />
          )}
        </div>
      </section>

      <section>
        <SectionHeader icon={Award} title="Skills" onAdd={addSkill} />
        <div className="grid grid-cols-1 gap-4">
          {data.skills.map((skill) => (
            <div key={skill.id} className="flex gap-3 items-end p-4 bg-slate-50 rounded-xl border border-slate-200">
              <Field label="Skill Name" className="flex-1">
                <Input
                  placeholder="e.g. React.js"
                  value={skill.name}
                  onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
                />
              </Field>
              <Field label="Level" className="w-32">
                <select
                  value={skill.level}
                  onChange={(e) => updateSkill(skill.id, { level: e.target.value })}
                  className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-blue-500 transition-all appearance-none cursor-pointer"
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Expert</option>
                </select>
              </Field>
              <button
                onClick={() => removeSkill(skill.id)}
                className="p-2.5 text-slate-300 hover:text-red-500 transition-colors"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}
          {data.skills.length === 0 && (
            <EmptyState message="Add your key skills" className="py-8" />
          )}
        </div>
      </section>
    </div>
  );
};
