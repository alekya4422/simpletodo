import {render, screen} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('Simple Todos Enhancements', () => {
  test('displays heading and initial todos list with delete and edit buttons', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', {name: /Simple Todos/i}),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Book the ticket for today evening/i),
    ).toBeInTheDocument()

    expect(screen.getAllByRole('button', {name: /Delete/i})).toHaveLength(8)
    expect(screen.getAllByRole('button', {name: /Edit/i})).toHaveLength(8)
    expect(screen.getAllByRole('checkbox')).toHaveLength(8)
  })

  test('deletes the respective todo when its Delete button is clicked', async () => {
    const user = userEvent.setup()
    render(<App />)

    const deleteButtons = screen.getAllByRole('button', {name: /Delete/i})
    await user.click(deleteButtons[0])

    expect(
      screen.queryByText(/Book the ticket for today evening/i),
    ).not.toBeInTheDocument()
    expect(screen.getAllByRole('button', {name: /Delete/i})).toHaveLength(7)
  })

  test('adds a new todo when title is entered and Add is clicked', async () => {
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByPlaceholderText(/Enter todo title/i)
    const addButton = screen.getByRole('button', {name: /Add/i})

    await user.type(input, 'Finish React assignment')
    await user.click(addButton)

    expect(screen.getByText('Finish React assignment')).toBeInTheDocument()
    expect(input).toHaveValue('')
    expect(screen.getAllByRole('button', {name: /Delete/i})).toHaveLength(9)
  })

  test('adds multiple todos with the same title when title and count are entered', async () => {
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByPlaceholderText(/Enter todo title/i)
    const addButton = screen.getByRole('button', {name: /Add/i})

    await user.type(input, 'Buy milk 3')
    await user.click(addButton)

    expect(screen.getAllByText('Buy milk')).toHaveLength(3)
    expect(screen.getAllByRole('button', {name: /Delete/i})).toHaveLength(11)
  })

  test('edits and saves a todo title when Edit and Save are clicked', async () => {
    const user = userEvent.setup()
    render(<App />)

    const editButtons = screen.getAllByRole('button', {name: /^Edit$/i})
    await user.click(editButtons[0])

    const saveButton = screen.getByRole('button', {name: /^Save$/i})
    expect(saveButton).toBeInTheDocument()

    const editInputs = screen.getAllByRole('textbox')
    const editInput = editInputs[1]
    await user.clear(editInput)
    await user.type(editInput, 'Updated ticket booking')
    await user.click(saveButton)

    expect(screen.getByText('Updated ticket booking')).toBeInTheDocument()
    expect(screen.queryByRole('button', {name: /^Save$/i})).not.toBeInTheDocument()
    expect(screen.getAllByRole('button', {name: /^Edit$/i})).toHaveLength(8)
  })

  test('marks a todo as completed with strikethrough when checkbox is checked', async () => {
    const user = userEvent.setup()
    render(<App />)

    const checkboxes = screen.getAllByRole('checkbox')
    const firstTodoText = screen.getByText(/Book the ticket for today evening/i)

    expect(firstTodoText).not.toHaveClass('completed-todo')
    await user.click(checkboxes[0])
    expect(checkboxes[0]).toBeChecked()
    expect(firstTodoText).toHaveClass('completed-todo')
  })
})
