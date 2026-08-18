import { useState } from 'react'
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Editor } from './Editor'
import { CVData } from '../types'
import { emptyData, sampleData } from '../test/fixtures'

const StatefulEditor = ({ initial }: { initial: CVData }) => {
  const [data, setData] = useState(initial)
  return <Editor data={data} onChange={setData} />
}

describe('Editor', () => {
  describe('personal information', () => {
    it('renders all personal info fields with current values', () => {
      render(<Editor data={sampleData} onChange={vi.fn()} />)
      expect(screen.getByDisplayValue('Jane Smith')).toBeInTheDocument()
      expect(screen.getByDisplayValue('Software Engineer')).toBeInTheDocument()
      expect(screen.getByDisplayValue('jane@example.com')).toBeInTheDocument()
      expect(screen.getByDisplayValue('+1 555 123 4567')).toBeInTheDocument()
      expect(screen.getByDisplayValue('Austin, TX')).toBeInTheDocument()
      expect(screen.getByDisplayValue('janesmith.dev')).toBeInTheDocument()
    })

    it('calls onChange with updated field when a personal info input changes', () => {
      const onChange = vi.fn()
      render(<Editor data={emptyData} onChange={onChange} />)
      fireEvent.change(screen.getByPlaceholderText('e.g. John Doe'), {
        target: { name: 'fullName', value: 'Alice' },
      })
      expect(onChange).toHaveBeenCalledWith({
        ...emptyData,
        personalInfo: { ...emptyData.personalInfo, fullName: 'Alice' },
      })
    })

    it('updates the summary through the textarea', () => {
      const onChange = vi.fn()
      render(<Editor data={emptyData} onChange={onChange} />)
      fireEvent.change(
        screen.getByPlaceholderText(/Write a brief overview/),
        { target: { name: 'summary', value: 'My summary' } }
      )
      expect(onChange).toHaveBeenCalledWith({
        ...emptyData,
        personalInfo: { ...emptyData.personalInfo, summary: 'My summary' },
      })
    })
  })

  describe('profile picture', () => {
    it('shows the upload button when no picture is set', () => {
      render(<Editor data={emptyData} onChange={vi.fn()} />)
      expect(screen.getByText('Photo')).toBeInTheDocument()
      expect(screen.queryByAltText('Profile')).not.toBeInTheDocument()
    })

    it('reads an uploaded file and stores it as a data URL', async () => {
      const onChange = vi.fn()
      const { container } = render(<Editor data={emptyData} onChange={onChange} />)
      const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement
      const file = new File(['fake-image'], 'photo.png', { type: 'image/png' })
      fireEvent.change(fileInput, { target: { files: [file] } })
      await vi.waitFor(() => expect(onChange).toHaveBeenCalled())
      const updated = onChange.mock.calls[0][0] as CVData
      expect(updated.personalInfo.profilePicture).toMatch(/^data:image\/png;base64,/)
    })

    it('does nothing when the file selection is cancelled', () => {
      const onChange = vi.fn()
      const { container } = render(<Editor data={emptyData} onChange={onChange} />)
      const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement
      fireEvent.change(fileInput, { target: { files: [] } })
      expect(onChange).not.toHaveBeenCalled()
    })

    it('shows the picture and removes it when the remove button is clicked', () => {
      const withPicture: CVData = {
        ...emptyData,
        personalInfo: {
          ...emptyData.personalInfo,
          profilePicture: 'data:image/png;base64,abc',
        },
      }
      const onChange = vi.fn()
      const { container } = render(<Editor data={withPicture} onChange={onChange} />)
      const img = screen.getByAltText('Profile')
      expect(img).toHaveAttribute('src', 'data:image/png;base64,abc')

      const removeButton = container.querySelector('.group button') as HTMLButtonElement
      fireEvent.click(removeButton)
      expect(onChange).toHaveBeenCalledWith({
        ...withPicture,
        personalInfo: { ...withPicture.personalInfo, profilePicture: undefined },
      })
    })
  })

  describe('experience section', () => {
    it('shows an empty state when there are no experiences', () => {
      render(<Editor data={emptyData} onChange={vi.fn()} />)
      expect(screen.getByText('No experience added yet')).toBeInTheDocument()
    })

    it('adds a blank experience when Add New is clicked', () => {
      render(<StatefulEditor initial={emptyData} />)
      const addButtons = screen.getAllByRole('button', { name: /Add New/ })
      fireEvent.click(addButtons[0])
      expect(screen.queryByText('No experience added yet')).not.toBeInTheDocument()
      expect(screen.getByPlaceholderText('Company Name')).toHaveValue('')
      expect(screen.getByLabelText('I currently work here')).not.toBeChecked()
    })

    it('updates only the targeted experience', () => {
      const onChange = vi.fn()
      render(<Editor data={sampleData} onChange={onChange} />)
      const companyInputs = screen.getAllByPlaceholderText('Company Name')
      fireEvent.change(companyInputs[1], { target: { value: 'Initech' } })
      const updated = onChange.mock.calls[0][0] as CVData
      expect(updated.experiences[0].company).toBe('Acme Corp')
      expect(updated.experiences[1].company).toBe('Initech')
    })

    it('disables the end date input only for current experiences', () => {
      render(<Editor data={sampleData} onChange={vi.fn()} />)
      const dateInputs = screen.getAllByPlaceholderText('MM/YY') as HTMLInputElement[]
      const disabled = dateInputs.filter((input) => input.disabled)
      expect(disabled).toHaveLength(1)
      expect(screen.getByDisplayValue('12/19')).not.toBeDisabled()
    })

    it('toggles the current checkbox', () => {
      const onChange = vi.fn()
      render(<Editor data={sampleData} onChange={onChange} />)
      const checkboxes = screen.getAllByLabelText('I currently work here')
      fireEvent.click(checkboxes[1])
      const updated = onChange.mock.calls[0][0] as CVData
      expect(updated.experiences[1].current).toBe(true)
    })

    it('removes an experience', () => {
      render(<StatefulEditor initial={sampleData} />)
      expect(screen.getByDisplayValue('Acme Corp')).toBeInTheDocument()
      const removeButtons = screen
        .getAllByRole('button')
        .filter((b) => b.className.includes('absolute top-4 right-4'))
      fireEvent.click(removeButtons[0])
      expect(screen.queryByDisplayValue('Acme Corp')).not.toBeInTheDocument()
      expect(screen.getByDisplayValue('Globex')).toBeInTheDocument()
    })
  })

  describe('education section', () => {
    it('shows an empty state when there are no educations', () => {
      render(<Editor data={emptyData} onChange={vi.fn()} />)
      expect(screen.getByText('No education added yet')).toBeInTheDocument()
    })

    it('adds a blank education when Add New is clicked', () => {
      render(<StatefulEditor initial={emptyData} />)
      const addButtons = screen.getAllByRole('button', { name: /Add New/ })
      fireEvent.click(addButtons[1])
      expect(screen.queryByText('No education added yet')).not.toBeInTheDocument()
      expect(screen.getByPlaceholderText('University Name')).toHaveValue('')
    })

    it('updates an education field', () => {
      const onChange = vi.fn()
      render(<Editor data={sampleData} onChange={onChange} />)
      fireEvent.change(screen.getByPlaceholderText('University Name'), {
        target: { value: 'Tech Institute' },
      })
      const updated = onChange.mock.calls[0][0] as CVData
      expect(updated.educations[0].school).toBe('Tech Institute')
    })

    it('removes an education', () => {
      render(<StatefulEditor initial={sampleData} />)
      expect(screen.getByDisplayValue('State University')).toBeInTheDocument()
      const removeButtons = screen
        .getAllByRole('button')
        .filter((b) => b.className.includes('absolute top-4 right-4'))
      fireEvent.click(removeButtons[2])
      expect(screen.queryByDisplayValue('State University')).not.toBeInTheDocument()
      expect(screen.getByText('No education added yet')).toBeInTheDocument()
    })
  })

  describe('skills section', () => {
    it('shows an empty state when there are no skills', () => {
      render(<Editor data={emptyData} onChange={vi.fn()} />)
      expect(screen.getByText('Add your key skills')).toBeInTheDocument()
    })

    it('adds a skill with Intermediate as the default level', () => {
      render(<StatefulEditor initial={emptyData} />)
      const addButtons = screen.getAllByRole('button', { name: /Add New/ })
      fireEvent.click(addButtons[2])
      expect(screen.queryByText('Add your key skills')).not.toBeInTheDocument()
      expect(screen.getByRole('combobox')).toHaveValue('Intermediate')
    })

    it('updates a skill name and level', () => {
      const onChange = vi.fn()
      render(<Editor data={sampleData} onChange={onChange} />)
      fireEvent.change(screen.getByDisplayValue('React'), {
        target: { value: 'Vue' },
      })
      let updated = onChange.mock.calls[0][0] as CVData
      expect(updated.skills[0].name).toBe('Vue')

      const selects = screen.getAllByRole('combobox')
      fireEvent.change(selects[1], { target: { value: 'Expert' } })
      updated = onChange.mock.calls[1][0] as CVData
      expect(updated.skills[1].level).toBe('Expert')
    })

    it('removes a skill', () => {
      render(<StatefulEditor initial={sampleData} />)
      expect(screen.getByDisplayValue('React')).toBeInTheDocument()
      const skillRows = screen.getAllByDisplayValue(/React|TypeScript/)
      expect(skillRows).toHaveLength(2)
      const removeButtons = screen
        .getAllByRole('button')
        .filter((b) => b.className.includes('p-2.5 text-slate-300'))
      fireEvent.click(removeButtons[0])
      expect(screen.queryByDisplayValue('React')).not.toBeInTheDocument()
      expect(screen.getByDisplayValue('TypeScript')).toBeInTheDocument()
    })
  })
})
