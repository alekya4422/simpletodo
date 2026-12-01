import {useState} from 'react'
import TodoItem from '../TodoItem'
import './index.css'

const initialTodosList = [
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

const SimpleTodo = () => {
  const [todosList, setTodosList] = useState(initialTodosList)

  const deleteTodo = id => {
    setTodosList(prevTodos => prevTodos.filter(eachTodo => eachTodo.id !== id))
  }

  return (
    <div className="simple-todos-bg-container">
      <div className="simple-todos-card">
        <h1 className="simple-todos-heading">Simple Todos</h1>
        <ul className="todos-list">
          {todosList.map(eachTodo => (
            <TodoItem
              key={eachTodo.id}
              todoDetails={eachTodo}
              deleteTodo={deleteTodo}
            />
          ))}
        </ul>
      </div>
    </div>
  )
}

export default SimpleTodo

