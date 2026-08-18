import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MinimalTemplate } from './MinimalTemplate'
import { emptyData, sampleData } from '../test/fixtures'

describe('MinimalTemplate', () => {
  it('shows a name placeholder when the name is empty', () => {
    render(<MinimalTemplate data={emptyData} />)
    expect(screen.getByText('Your Name')).toBeInTheDocument()
  })

  it('renders section headers', () => {
    render(<MinimalTemplate data={emptyData} />)
    expect(screen.getByText('About')).toBeInTheDocument()
    expect(screen.getByText('Experience')).toBeInTheDocument()
    expect(screen.getByText('Education')).toBeInTheDocument()
    expect(screen.getByText('Skills')).toBeInTheDocument()
  })

  it('renders contact details and summary', () => {
    render(<MinimalTemplate data={sampleData} />)
    expect(screen.getByText('Jane Smith')).toBeInTheDocument()
    expect(screen.getByText('jane@example.com')).toBeInTheDocument()
    expect(screen.getByText('+1 555 123 4567')).toBeInTheDocument()
    expect(
      screen.getByText('Engineer with 8 years of experience building web applications.')
    ).toBeInTheDocument()
  })

  it('renders experiences with Present for current roles', () => {
    render(<MinimalTemplate data={sampleData} />)
    expect(screen.getByText('Senior Developer')).toBeInTheDocument()
    expect(screen.getByText('01/20 — Present')).toBeInTheDocument()
    expect(screen.getByText('06/16 — 12/19')).toBeInTheDocument()
  })

  it('renders education and skills', () => {
    render(<MinimalTemplate data={sampleData} />)
    expect(screen.getByText('BSc Computer Science')).toBeInTheDocument()
    expect(screen.getByText('State University')).toBeInTheDocument()
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText('TypeScript')).toBeInTheDocument()
  })
})
