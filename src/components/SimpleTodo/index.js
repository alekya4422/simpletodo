import {useState} from 'react'
import TodoItem from '../TodoItem'
import './index.css'

const initialTodosList = [
  {
    id: 1,
    title: 'Book the ticket for today evening',
    isChecked: false,
  },
  {
    id: 2,
    title: 'Rent the movie for tomorrow movie night',
    isChecked: false,
  },
  {
    id: 3,
    title: 'Confirm the slot for the yoga session tomorrow morning',
    isChecked: false,
  },
  {
    id: 4,
    title: 'Drop the parcel at Bloomingdale',
    isChecked: false,
  },
  {
    id: 5,
    title: 'Order fruits on Big Basket',
    isChecked: false,
  },
  {
    id: 6,
    title: 'Fix the production issue',
    isChecked: false,
  },
  {
    id: 7,
    title: 'Confirm my slot for Saturday Night',
    isChecked: false,
  },
  {
    id: 8,
    title: 'Get essentials for Sunday car wash',
    isChecked: false,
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

const SimpleTodo = () => {
  const [todosList, setTodosList] = useState(initialTodosList)
  const [inputText, setInputText] = useState('')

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
        isChecked: false,
      }))
      return [...prevTodos, ...newTodos]
    })

    setInputText('')
  }

  const deleteTodo = id => {
    setTodosList(prevTodos => prevTodos.filter(eachTodo => eachTodo.id !== id))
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

  const updateTodoTitle = (id, newTitle) => {
    setTodosList(prevTodos =>
      prevTodos.map(eachTodo =>
        eachTodo.id === id ? {...eachTodo, title: newTitle} : eachTodo,
      ),
    )
  }

  return (
    <div className="simple-todos-bg-container">
      <div className="simple-todos-card">
        <h1 className="simple-todos-heading">Simple Todos</h1>
        <div className="add-todo-container">
          <input
            type="text"
            className="add-todo-input"
            placeholder="Enter todo title (e.g. Read book 3)"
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
          {todosList.map(eachTodo => (
            <TodoItem
              key={eachTodo.id}
              todoDetails={eachTodo}
              deleteTodo={deleteTodo}
              toggleTodoComplete={toggleTodoComplete}
              updateTodoTitle={updateTodoTitle}
            />
          ))}
        </ul>
      </div>
    </div>
  )
}

export default SimpleTodo
