import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from './App'

const printMock = vi.fn()
vi.mock('react-to-print', () => ({
  useReactToPrint: vi.fn(() => printMock),
}))

describe('App', () => {
  it('renders the editor and the default advanced template', () => {
    render(<App />)
    expect(screen.getByText('CV Builder')).toBeInTheDocument()
    expect(screen.getByText('Personal Information')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Download PDF' })).toBeInTheDocument()
  })

  it('shows all eight template options in the desktop header', () => {
    render(<App />)
    const labels = [
      'Modern',
      'Professional',
      'Minimal',
      'Advanced',
      'Timeline',
      'Dashboard',
      'Portfolio',
      'Creative',
    ]
    for (const label of labels) {
      expect(screen.getByRole('button', { name: label })).toBeInTheDocument()
    }
  })

  it('switches templates when a template button is clicked', () => {
    render(<App />)
    const advancedButton = screen.getByRole('button', { name: 'Advanced' })
    expect(advancedButton.className).toContain('text-blue-600')

    const minimalButton = screen.getByRole('button', { name: 'Minimal' })
    fireEvent.click(minimalButton)
    expect(minimalButton.className).toContain('text-blue-600')
    expect(advancedButton.className).not.toContain('text-blue-600')
  })

  it('renders each template without crashing', () => {
    render(<App />)
    const labels = [
      'Modern',
      'Professional',
      'Minimal',
      'Timeline',
      'Dashboard',
      'Portfolio',
      'Creative',
      'Advanced',
    ]
    for (const label of labels) {
      fireEvent.click(screen.getByRole('button', { name: label }))
      expect(screen.getByText('Personal Information')).toBeInTheDocument()
    }
  })

  it('triggers print when Download PDF is clicked', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Download PDF' }))
    expect(printMock).toHaveBeenCalled()
  })

  it('updates the preview when editing the full name', () => {
    render(<App />)
    fireEvent.change(screen.getByPlaceholderText('e.g. John Doe'), {
      target: { name: 'fullName', value: 'Test Person' },
    })
    expect(screen.getByText('Test Person')).toBeInTheDocument()
  })

  it('zooms in, out, and resets within bounds', () => {
    const { container } = render(<App />)
    const scaled = container.querySelector('[style*="scale"]') as HTMLElement
    const zoomIn = screen.getByTitle('Zoom In')
    const zoomOut = screen.getByTitle('Zoom Out')
    const reset = screen.getByTitle('Reset Zoom')

    expect(scaled.style.transform).toBe('scale(0.8)')

    for (let i = 0; i < 6; i++) fireEvent.click(zoomIn)
    expect(scaled.style.transform).toBe('scale(1.2)')

    for (let i = 0; i < 10; i++) fireEvent.click(zoomOut)
    expect(scaled.style.transform).toBe('scale(0.4)')

    fireEvent.click(reset)
    expect(scaled.style.transform).toBe('scale(0.8)')
  })

  it('opens and closes the mobile template menu', () => {
    render(<App />)
    expect(screen.queryByText('Select Template')).not.toBeInTheDocument()
    const mobileHeader = screen.getByText('CV Pro').closest('header') as HTMLElement
    const menuToggle = mobileHeader.querySelectorAll('button')[1]
    fireEvent.click(menuToggle)
    expect(screen.getByText('Select Template')).toBeInTheDocument()
    fireEvent.click(menuToggle)
    expect(screen.queryByText('Select Template')).not.toBeInTheDocument()
  })

  it('selecting a template from the mobile menu closes the menu', () => {
    render(<App />)
    const mobileHeader = screen.getByText('CV Pro').closest('header') as HTMLElement
    fireEvent.click(mobileHeader.querySelectorAll('button')[1])
    const menu = screen.getByText('Select Template').parentElement as HTMLElement
    const modernOption = Array.from(menu.querySelectorAll('button')).find(
      (b) => b.textContent === 'Modern'
    ) as HTMLButtonElement
    fireEvent.click(modernOption)
    expect(screen.queryByText('Select Template')).not.toBeInTheDocument()
  })

  it('switches between edit and preview tabs on mobile', () => {
    render(<App />)
    const editorTab = screen.getByRole('button', { name: /Editor/ })
    const previewTab = screen.getByRole('button', { name: /Preview/ })
    expect(editorTab.className).toContain('text-blue-600')
    fireEvent.click(previewTab)
    expect(previewTab.className).toContain('text-blue-600')
    expect(editorTab.className).toContain('text-slate-400')
    fireEvent.click(editorTab)
    expect(editorTab.className).toContain('text-blue-600')
  })
})
