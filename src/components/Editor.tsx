import React, { useRef, useState } from 'react';
import { CVData, Experience, Education, Skill } from '../types';
import { createId } from '../lib/id';
import { Plus, Trash2, Upload, X, User, Briefcase, GraduationCap, Award } from 'lucide-react';

interface EditorProps {
  data: CVData;
  onChange: (data: CVData) => void;
}

const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

export const Editor: React.FC<EditorProps> = ({ data, onChange }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);

  const handlePersonalInfoChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    onChange({
      ...data,
      personalInfo: { ...data.personalInfo, [name]: value },
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setPhotoError(null);

    if (!file.type.startsWith('image/')) {
      setPhotoError('That file is not an image. Please choose a JPG or PNG.');
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setPhotoError('That image is larger than 5 MB. Please choose a smaller file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        setPhotoError('Could not read that image. Please try another file.');
        return;
      }
      onChange({
        ...data,
        personalInfo: { ...data.personalInfo, profilePicture: reader.result },
      });
    };
    reader.onerror = () => {
      console.error('Failed to read profile picture:', reader.error);
      setPhotoError(reader.error?.message ?? 'Could not read that image. Please try another file.');
    };

    try {
      reader.readAsDataURL(file);
    } catch (error) {
      console.error('Failed to read profile picture:', error);
      setPhotoError('Could not read that image. Please try another file.');
    }
  };

  const removeProfilePicture = () => {
    setPhotoError(null);
    onChange({
      ...data,
      personalInfo: { ...data.personalInfo, profilePicture: undefined },
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const addExperience = () => {
    const newExp: Experience = {
      id: createId(),
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
    };
    onChange({ ...data, experiences: [...data.experiences, newExp] });
  };

  const updateExperience = (id: string, field: keyof Experience, value: any) => {
    onChange({
      ...data,
      experiences: data.experiences.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      ),
    });
  };

  const removeExperience = (id: string) => {
    onChange({
      ...data,
      experiences: data.experiences.filter((exp) => exp.id !== id),
    });
  };

  const addEducation = () => {
    const newEdu: Education = {
      id: createId(),
      school: '',
      degree: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
    };
    onChange({ ...data, educations: [...data.educations, newEdu] });
  };

  const updateEducation = (id: string, field: keyof Education, value: any) => {
    onChange({
      ...data,
      educations: data.educations.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      ),
    });
  };

  const removeEducation = (id: string) => {
    onChange({
      ...data,
      educations: data.educations.filter((edu) => edu.id !== id),
    });
  };

  const addSkill = () => {
    const newSkill: Skill = { id: createId(), name: '', level: 'Intermediate' };
    onChange({ ...data, skills: [...data.skills, newSkill] });
  };

  const updateSkill = (id: string, field: keyof Skill, value: string) => {
    onChange({
      ...data,
      skills: data.skills.map((skill) =>
        skill.id === id ? { ...skill, [field]: value } : skill
      ),
    });
  };

  const removeSkill = (id: string) => {
    onChange({
      ...data,
      skills: data.skills.filter((skill) => skill.id !== id),
    });
  };

  const Input = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <input
      {...props}
      className={`w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all ${props.className}`}
    />
  );

  const TextArea = (props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => (
    <textarea
      {...props}
      className={`w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all min-h-[100px] ${props.className}`}
    />
  );

  const SectionHeader = ({ icon: Icon, title, onAdd }: { icon: any, title: string, onAdd?: () => void }) => (
    <div className="flex justify-between items-center mb-6">
      <div className="flex items-center gap-3">
        <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
          <Icon size={20} />
        </div>
        <h2 className="text-lg font-bold text-slate-800">{title}</h2>
      </div>
      {onAdd && (
        <button
          onClick={onAdd}
          className="flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors"
        >
          <Plus size={16} /> Add New
        </button>
      )}
    </div>
  );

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
              {photoError && (
                <p role="alert" className="mt-2 text-xs font-bold text-red-600">
                  {photoError}
                </p>
              )}
            </div>
          </div>

          <div className="col-span-1 md:col-span-2">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Full Name</label>
            <Input
              name="fullName"
              placeholder="e.g. John Doe"
              value={data.personalInfo.fullName}
              onChange={handlePersonalInfoChange}
            />
          </div>

          <div className="col-span-1 md:col-span-2">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Job Title</label>
            <Input
              name="jobTitle"
              placeholder="e.g. Senior Software Engineer"
              value={data.personalInfo.jobTitle}
              onChange={handlePersonalInfoChange}
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Email</label>
            <Input
              type="email"
              name="email"
              placeholder="john@example.com"
              value={data.personalInfo.email}
              onChange={handlePersonalInfoChange}
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Phone</label>
            <Input
              name="phone"
              placeholder="+1 234 567 890"
              value={data.personalInfo.phone}
              onChange={handlePersonalInfoChange}
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Location</label>
            <Input
              name="location"
              placeholder="New York, USA"
              value={data.personalInfo.location}
              onChange={handlePersonalInfoChange}
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Website</label>
            <Input
              name="website"
              placeholder="portfolio.com"
              value={data.personalInfo.website}
              onChange={handlePersonalInfoChange}
            />
          </div>

          <div className="col-span-1 md:col-span-2">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Professional Summary</label>
            <TextArea
              name="summary"
              placeholder="Write a brief overview of your professional background and key achievements..."
              value={data.personalInfo.summary}
              onChange={handlePersonalInfoChange}
            />
          </div>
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
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">Company</label>
                  <Input
                    placeholder="Company Name"
                    value={exp.company}
                    onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">Position</label>
                  <Input
                    placeholder="e.g. UI Designer"
                    value={exp.position}
                    onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                  />
                </div>
                <div className="flex gap-2">
                  <div className="flex-1">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">Start</label>
                    <Input
                      placeholder="MM/YY"
                      value={exp.startDate}
                      onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">End</label>
                    <Input
                      placeholder="MM/YY"
                      value={exp.endDate}
                      disabled={exp.current}
                      onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                    />
                  </div>
                </div>
                <label className="flex items-center gap-2 col-span-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={exp.current}
                    onChange={(e) => updateExperience(exp.id, 'current', e.target.checked)}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-xs font-bold text-slate-600">I currently work here</span>
                </label>
                <div className="col-span-2">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">Description</label>
                  <TextArea
                    placeholder="Key responsibilities and achievements..."
                    value={exp.description}
                    onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                  />
                </div>
              </div>
            </div>
          ))}
          {data.experiences.length === 0 && (
            <div className="py-12 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-slate-400 bg-slate-50/50">
              <Briefcase size={32} className="mb-3 opacity-20" />
              <p className="text-sm font-bold">No experience added yet</p>
            </div>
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
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">School / University</label>
                  <Input
                    placeholder="University Name"
                    value={edu.school}
                    onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                  />
                </div>
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">Degree</label>
                  <Input
                    placeholder="e.g. Bachelor of Design"
                    value={edu.degree}
                    onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                  />
                </div>
                <div className="flex gap-2">
                  <div className="flex-1">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">Start</label>
                    <Input
                      placeholder="YYYY"
                      value={edu.startDate}
                      onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)}
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">End</label>
                    <Input
                      placeholder="YYYY"
                      value={edu.endDate}
                      disabled={edu.current}
                      onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)}
                    />
                  </div>
                </div>
                <label className="flex items-center gap-2 col-span-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={edu.current}
                    onChange={(e) => updateEducation(edu.id, 'current', e.target.checked)}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-xs font-bold text-slate-600">Currently studying</span>
                </label>
              </div>
            </div>
          ))}
          {data.educations.length === 0 && (
            <div className="py-12 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-slate-400 bg-slate-50/50">
              <GraduationCap size={32} className="mb-3 opacity-20" />
              <p className="text-sm font-bold">No education added yet</p>
            </div>
          )}
        </div>
      </section>

      <section>
        <SectionHeader icon={Award} title="Skills" onAdd={addSkill} />
        <div className="grid grid-cols-1 gap-4">
          {data.skills.map((skill) => (
            <div key={skill.id} className="flex gap-3 items-end p-4 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex-1">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">Skill Name</label>
                <Input
                  placeholder="e.g. React.js"
                  value={skill.name}
                  onChange={(e) => updateSkill(skill.id, 'name', e.target.value)}
                />
              </div>
              <div className="w-32">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">Level</label>
                <select
                  value={skill.level}
                  onChange={(e) => updateSkill(skill.id, 'level', e.target.value)}
                  className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-blue-500 transition-all appearance-none cursor-pointer"
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Expert</option>
                </select>
              </div>
              <button
                onClick={() => removeSkill(skill.id)}
                className="p-2.5 text-slate-300 hover:text-red-500 transition-colors"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}
          {data.skills.length === 0 && (
            <div className="py-8 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-slate-400 bg-slate-50/50">
              <p className="text-sm font-bold">Add your key skills</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
