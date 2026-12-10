import {useState} from 'react'
import './index.css'

export const initialTodosList = [
  {
    id: 1,
    title: 'Book the ticket for today evening',
  },
  {
    id: 2,
    title: 'Rent the movie for tomorrow movie night',
  },
  {
    id: 3,
    title: 'Confirm the slot for the yoga session tomorrow morning',
  },
  {
    id: 4,
    title: 'Drop the parcel at Bloomingdale',
  },
  {
    id: 5,
    title: 'Order fruits on Big Basket',
  },
  {
    id: 6,
    title: 'Fix the production issue',
  },
  {
    id: 7,
    title: 'Confirm my slot for Saturday Night',
  },
  {
    id: 8,
    title: 'Get essentials for Sunday car wash',
  },
]

const parseTodoInput = rawInput => {
  const trimmed = rawInput.trim()
  const parts = trimmed.split(' ')
  const lastPart = parts[parts.length - 1]
  const parsedCount = Number(lastPart)

  if (
    parts.length > 1 &&
    lastPart !== '' &&
    !Number.isNaN(parsedCount) &&
    Number.isInteger(parsedCount) &&
    parsedCount > 0
  ) {
    return {
      title: parts.slice(0, -1).join(' ').trim(),
      count: parsedCount,
    }
  }

  return {
    title: trimmed,
    count: 1,
  }
}

const SimpleTodos = () => {
  const [todosList, setTodosList] = useState(initialTodosList)
  const [inputText, setInputText] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState('')

  const onChangeInput = event => {
    setInputText(event.target.value)
  }

  const onAddTodo = () => {
    const trimmed = inputText.trim()
    if (trimmed === '') {
      return
    }

    const {title, count} = parseTodoInput(trimmed)
    if (title === '') {
      return
    }

    setTodosList(prevTodos => {
      const maxId = prevTodos.reduce(
        (acc, todo) => (todo.id > acc ? todo.id : acc),
        0,
      )
      const newTodos = Array.from({length: count}, (_, index) => ({
        id: maxId + index + 1,
        title,
      }))
      return [...prevTodos, ...newTodos]
    })

    setInputText('')
  }

  const deleteTodo = id => {
    setTodosList(prevTodos => prevTodos.filter(eachTodo => eachTodo.id !== id))
    setEditingId(prevEditingId => (prevEditingId === id ? null : prevEditingId))
  }

  const toggleTodoComplete = id => {
    setTodosList(prevTodos =>
      prevTodos.map(eachTodo =>
        eachTodo.id === id
          ? {...eachTodo, isChecked: !eachTodo.isChecked}
          : eachTodo,
      ),
    )
  }

  const onClickEdit = todo => {
    setEditingId(todo.id)
    setEditText(todo.title)
  }

  const onClickSave = id => {
    const trimmedTitle = editText.trim()
    if (trimmedTitle !== '') {
      setTodosList(prevTodos =>
        prevTodos.map(eachTodo =>
          eachTodo.id === id ? {...eachTodo, title: trimmedTitle} : eachTodo,
        ),
      )
    }
    setEditingId(null)
  }

  return (
    <div className="simple-todos-bg-container">
      <div className="simple-todos-card">
        <h1 className="simple-todos-heading">Simple Todos</h1>
        <div className="add-todo-container">
          <input
            type="text"
            className="add-todo-input"
            placeholder="Add Task"
            value={inputText}
            onChange={onChangeInput}
          />
          <button
            type="button"
            className="add-todo-button"
            onClick={onAddTodo}
          >
            Add
          </button>
        </div>
        <ul className="todos-list">
          {todosList.map(eachTodo => {
            const isEditing = editingId === eachTodo.id
            const titleClassName = eachTodo.isChecked
              ? 'todo-title completed-todo'
              : 'todo-title'
            const titleStyle = eachTodo.isChecked
              ? {textDecoration: 'line-through'}
              : undefined

            return (
              <li key={eachTodo.id} className="todo-item">
                <div className="todo-content">
                  <input
                    type="checkbox"
                    className="todo-checkbox"
                    checked={eachTodo.isChecked === true}
                    onChange={() => toggleTodoComplete(eachTodo.id)}
                  />
                  {isEditing ? (
                    <input
                      type="text"
                      className="edit-todo-input"
                      value={editText}
                      onChange={event => setEditText(event.target.value)}
                    />
                  ) : (
                    <p className={titleClassName} style={titleStyle}>
                      {eachTodo.title}
                    </p>
                  )}
                </div>
                <div className="todo-actions">
                  {isEditing ? (
                    <button
                      type="button"
                      className="save-button"
                      onClick={() => onClickSave(eachTodo.id)}
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="edit-button"
                      onClick={() => onClickEdit(eachTodo)}
                    >
                      Edit
                    </button>
                  )}
                  <button
                    type="button"
                    className="delete-button"
                    onClick={() => deleteTodo(eachTodo.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

export {SimpleTodos}
export default SimpleTodos
