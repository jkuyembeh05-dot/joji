import { CVData } from '../types'

export const emptyData: CVData = {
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
}

export const sampleData: CVData = {
  personalInfo: {
    fullName: 'Jane Smith',
    jobTitle: 'Software Engineer',
    email: 'jane@example.com',
    phone: '+1 555 123 4567',
    location: 'Austin, TX',
    website: 'janesmith.dev',
    summary: 'Engineer with 8 years of experience building web applications.',
  },
  experiences: [
    {
      id: 'exp-1',
      company: 'Acme Corp',
      position: 'Senior Developer',
      location: 'Austin, TX',
      startDate: '01/20',
      endDate: '',
      current: true,
      description: 'Led a team of five engineers.',
    },
    {
      id: 'exp-2',
      company: 'Globex',
      position: 'Developer',
      location: 'Remote',
      startDate: '06/16',
      endDate: '12/19',
      current: false,
      description: 'Built internal tooling.',
    },
  ],
  educations: [
    {
      id: 'edu-1',
      school: 'State University',
      degree: 'BSc Computer Science',
      location: 'Austin, TX',
      startDate: '2012',
      endDate: '2016',
      current: false,
    },
  ],
  skills: [
    { id: 'skill-1', name: 'React', level: 'Expert' },
    { id: 'skill-2', name: 'TypeScript', level: 'Intermediate' },
  ],
}
