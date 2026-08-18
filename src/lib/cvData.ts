import { CVData, Education, Experience, PersonalInfo, Skill } from '../types';

interface Identifiable {
  id: string;
}

export const emptyCVData: CVData = {
  personalInfo: {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    summary: '',
  },
  experiences: [],
  educations: [],
  skills: [],
};

export const createExperience = (): Experience => ({
  id: crypto.randomUUID(),
  company: '',
  position: '',
  location: '',
  startDate: '',
  endDate: '',
  current: false,
  description: '',
});

export const createEducation = (): Education => ({
  id: crypto.randomUUID(),
  school: '',
  degree: '',
  location: '',
  startDate: '',
  endDate: '',
  current: false,
});

export const createSkill = (): Skill => ({
  id: crypto.randomUUID(),
  name: '',
  level: 'Intermediate',
});

export const withPersonalInfo = (data: CVData, patch: Partial<PersonalInfo>): CVData => ({
  ...data,
  personalInfo: { ...data.personalInfo, ...patch },
});

export const withItemAdded = <T>(items: T[], item: T): T[] => [...items, item];

export const withItemUpdated = <T extends Identifiable>(
  items: T[],
  id: string,
  patch: Partial<T>
): T[] => items.map((item) => (item.id === id ? { ...item, ...patch } : item));

export const withItemRemoved = <T extends Identifiable>(items: T[], id: string): T[] =>
  items.filter((item) => item.id !== id);
