import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { AdvancedTemplate } from './AdvancedTemplate'
import { ProfessionalTemplate } from './ProfessionalTemplate'
import { TimelineTemplate } from './TimelineTemplate'
import { SkillsDashboardTemplate } from './SkillsDashboardTemplate'
import { PortfolioTemplate } from './PortfolioTemplate'
import { GradientCreativeTemplate } from './GradientCreativeTemplate'
import { CVData } from '../types'
import { emptyData, sampleData } from '../test/fixtures'

const withPicture: CVData = {
  ...sampleData,
  personalInfo: {
    ...sampleData.personalInfo,
    profilePicture: 'data:image/png;base64,abc',
  },
}

const templates = [
  { name: 'AdvancedTemplate', Component: AdvancedTemplate },
  { name: 'ProfessionalTemplate', Component: ProfessionalTemplate },
  { name: 'TimelineTemplate', Component: TimelineTemplate },
  { name: 'SkillsDashboardTemplate', Component: SkillsDashboardTemplate },
  { name: 'PortfolioTemplate', Component: PortfolioTemplate },
  { name: 'GradientCreativeTemplate', Component: GradientCreativeTemplate },
] as const

describe.each(templates)('$name', ({ Component }) => {
  it('shows a name placeholder when the name is empty', () => {
    render(<Component data={emptyData} />)
    expect(screen.getByText('Your Name')).toBeInTheDocument()
  })

  it('renders personal info', () => {
    render(<Component data={sampleData} />)
    expect(screen.getByText('Jane Smith')).toBeInTheDocument()
    expect(screen.getAllByText(/jane@example.com/).length).toBeGreaterThan(0)
  })

  it('renders experience entries', () => {
    render(<Component data={sampleData} />)
    expect(screen.getAllByText(/Senior Developer/).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/Acme Corp/).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/Present/i).length).toBeGreaterThan(0)
  })

  it('renders education entries', () => {
    render(<Component data={sampleData} />)
    expect(screen.getAllByText(/BSc Computer Science/).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/State University/).length).toBeGreaterThan(0)
  })

  it('renders skills', () => {
    render(<Component data={sampleData} />)
    expect(screen.getAllByText(/React/).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/TypeScript/).length).toBeGreaterThan(0)
  })

  it('renders with a profile picture without crashing', () => {
    render(<Component data={withPicture} />)
    expect(screen.getByText('Jane Smith')).toBeInTheDocument()
  })
})

describe('SkillsDashboardTemplate skill percentages', () => {
  it('maps skill levels to percentages', () => {
    const data: CVData = {
      ...sampleData,
      skills: [
        { id: 's1', name: 'Alpha', level: 'Expert' },
        { id: 's2', name: 'Beta', level: 'Intermediate' },
        { id: 's3', name: 'Gamma', level: 'Beginner' },
        { id: 's4', name: 'Delta', level: 'Unknown' },
      ],
    }
    render(<SkillsDashboardTemplate data={data} />)
    expect(screen.getByText('95%')).toBeInTheDocument()
    expect(screen.getByText('70%')).toBeInTheDocument()
    expect(screen.getByText('40%')).toBeInTheDocument()
    expect(screen.getByText('50%')).toBeInTheDocument()
  })

  it('shows counts of experiences, educations, and skills', () => {
    render(<SkillsDashboardTemplate data={sampleData} />)
    expect(screen.getAllByText('Experience')[0].previousElementSibling?.textContent).toBe('2')
    expect(screen.getAllByText('Education')[0].previousElementSibling?.textContent).toBe('1')
    expect(screen.getAllByText('Skills')[0].previousElementSibling?.textContent).toBe('2')
  })
})
