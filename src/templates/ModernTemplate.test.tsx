import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ModernTemplate } from './ModernTemplate'
import { emptyData, sampleData } from '../test/fixtures'

describe('ModernTemplate', () => {
  it('shows placeholders when personal info is empty', () => {
    render(<ModernTemplate data={emptyData} />)
    expect(screen.getByText('Your Name')).toBeInTheDocument()
    expect(screen.getByText('Job Title')).toBeInTheDocument()
  })

  it('hides contact details that are empty', () => {
    render(<ModernTemplate data={emptyData} />)
    expect(screen.queryByText(/@/)).not.toBeInTheDocument()
  })

  it('renders personal info and contact details', () => {
    render(<ModernTemplate data={sampleData} />)
    expect(screen.getByText('Jane Smith')).toBeInTheDocument()
    expect(screen.getByText('Software Engineer')).toBeInTheDocument()
    expect(screen.getByText(/jane@example.com/)).toBeInTheDocument()
    expect(screen.getByText(/\+1 555 123 4567/)).toBeInTheDocument()
    expect(screen.getByText(/Austin, TX/)).toBeInTheDocument()
    expect(screen.getByText(/janesmith.dev/)).toBeInTheDocument()
  })

  it('renders experiences with Present for current roles', () => {
    render(<ModernTemplate data={sampleData} />)
    expect(screen.getByText('Senior Developer')).toBeInTheDocument()
    expect(screen.getByText('Acme Corp')).toBeInTheDocument()
    expect(screen.getByText('01/20 - Present')).toBeInTheDocument()
    expect(screen.getByText('06/16 - 12/19')).toBeInTheDocument()
  })

  it('renders education and skills', () => {
    render(<ModernTemplate data={sampleData} />)
    expect(screen.getByText('BSc Computer Science')).toBeInTheDocument()
    expect(screen.getByText('State University')).toBeInTheDocument()
    expect(screen.getByText(/React/)).toBeInTheDocument()
    expect(screen.getByText('Expert')).toBeInTheDocument()
  })
})
