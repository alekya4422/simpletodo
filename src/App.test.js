import {render, screen} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('Simple Todos', () => {
  test('displays heading and initial todos list with delete buttons', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', {name: /Simple Todos/i}),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Book the ticket for today evening/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Get essentials for Sunday car wash/i),
    ).toBeInTheDocument()

    const deleteButtons = screen.getAllByRole('button', {name: /Delete/i})
    expect(deleteButtons).toHaveLength(8)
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
})

