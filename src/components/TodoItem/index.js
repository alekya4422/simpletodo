import {useState} from 'react'
import './index.css'

const TodoItem = props => {
  const {todoDetails, deleteTodo, toggleComplete, updateTodoTitle} = props
  const {id, title, isCompleted} = todoDetails
  const [isEditing, setIsEditing] = useState(false)
  const [editedTitle, setEditedTitle] = useState(title)

  const onDeleteTodo = () => {
    deleteTodo(id)
  }

  const onToggleCheckbox = () => {
    toggleComplete(id)
  }

  const onClickEdit = () => {
    setEditedTitle(title)
    setIsEditing(true)
  }

  const onClickSave = () => {
    const trimmedTitle = editedTitle.trim()
    if (trimmedTitle !== '') {
      updateTodoTitle(id, trimmedTitle)
    }
    setIsEditing(false)
  }

  const onChangeEditInput = event => {
    setEditedTitle(event.target.value)
  }

  const onKeyDownEditInput = event => {
    if (event.key === 'Enter') {
      onClickSave()
    }
  }

  const titleClassName = isCompleted ? 'title completed-title' : 'title'

  return (
    <li className="todo-item">
      <div className="todo-content">
        <input
          type="checkbox"
          className="todo-checkbox"
          checked={Boolean(isCompleted)}
          onChange={onToggleCheckbox}
        />
        {isEditing ? (
          <input
            type="text"
            className="edit-input"
            value={editedTitle}
            onChange={onChangeEditInput}
            onKeyDown={onKeyDownEditInput}
          />
        ) : (
          <p className={titleClassName}>{title}</p>
        )}
      </div>
      <div className="todo-actions">
        {isEditing ? (
          <button type="button" className="save-btn" onClick={onClickSave}>
            Save
          </button>
        ) : (
          <button type="button" className="edit-btn" onClick={onClickEdit}>
            Edit
          </button>
        )}
        <button type="button" className="delete-btn" onClick={onDeleteTodo}>
          Delete
        </button>
      </div>
    </li>
  )
}

export default TodoItem
