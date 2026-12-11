import {useState} from 'react'
import TodoItem from '../TodoItem'
import AddButton from '../AddButton'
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
          <AddButton onClick={onAddTodo} />
        </div>
        <ul className="todos-list">
          {todosList.map(eachTodo => (
            <TodoItem
              key={eachTodo.id}
              todoDetails={eachTodo}
              isEditing={editingId === eachTodo.id}
              editText={editText}
              onChangeEditText={event => setEditText(event.target.value)}
              onEdit={onClickEdit}
              onSave={onClickSave}
              onDelete={deleteTodo}
              onToggle={toggleTodoComplete}
            />
          ))}
        </ul>
      </div>
    </div>
  )
}

export {SimpleTodos}
export default SimpleTodos
