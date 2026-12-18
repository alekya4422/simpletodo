import {Component} from 'react'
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

class SimpleTodos extends Component {
  state = {
    todoList: initialTodosList.map(eachTodo => ({
      ...eachTodo,
      isCompleted: false,
    })),
    inputText: '',
  }

  onChangeInput = event => {
    this.setState({inputText: event.target.value})
  }

  onAddTodo = event => {
    event.preventDefault()
    const {inputText, todoList} = this.state
    const trimmedInput = inputText.trim()

    if (trimmedInput === '') {
      return
    }

    const match = trimmedInput.match(/^(.*\S)\s+(\d+)$/)
    let title = trimmedInput
    let count = 1

    if (match) {
      const parsedCount = parseInt(match[2], 10)
      if (parsedCount > 0) {
        title = match[1].trim()
        count = parsedCount
      }
    }

    const maxId =
      todoList.length > 0
        ? Math.max(...todoList.map(eachTodo => eachTodo.id))
        : 0

    const newTodos = Array.from({length: count}, (_, index) => ({
      id: maxId + 1 + index,
      title,
      isCompleted: false,
    }))

    this.setState({
      todoList: [...todoList, ...newTodos],
      inputText: '',
    })
  }

  deleteTodo = id => {
    const {todoList} = this.state
    const updatedTodosList = todoList.filter(eachTodo => eachTodo.id !== id)

    this.setState({
      todoList: updatedTodosList,
    })
  }

  toggleComplete = id => {
    this.setState(prevState => ({
      todoList: prevState.todoList.map(eachTodo =>
        eachTodo.id === id
          ? {...eachTodo, isCompleted: !eachTodo.isCompleted}
          : eachTodo,
      ),
    }))
  }

  updateTodoTitle = (id, updatedTitle) => {
    this.setState(prevState => ({
      todoList: prevState.todoList.map(eachTodo =>
        eachTodo.id === id ? {...eachTodo, title: updatedTitle} : eachTodo,
      ),
    }))
  }

  render() {
    const {todoList, inputText} = this.state

    return (
      <div className="simple-todos-app-container">
        <div className="simple-todos-container">
          <h1 className="heading">Simple Todos</h1>
          <form className="add-todo-container" onSubmit={this.onAddTodo}>
            <input
              type="text"
              className="todo-input"
              placeholder="Enter todo or 'title count'"
              value={inputText}
              onChange={this.onChangeInput}
            />
            <button type="submit" className="add-btn">
              Add
            </button>
          </form>
          <ul className="todos-list">
            {todoList.map(eachTodo => (
              <TodoItem
                key={eachTodo.id}
                todoDetails={eachTodo}
                deleteTodo={this.deleteTodo}
                toggleComplete={this.toggleComplete}
                updateTodoTitle={this.updateTodoTitle}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default SimpleTodos
