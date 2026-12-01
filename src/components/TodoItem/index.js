import {useState} from 'react'
import './index.css'

const TodoItem = props => {
  const {todoDetails, deleteTodo, toggleTodoComplete, updateTodoTitle} = props
  const {id, title, isChecked = false} = todoDetails

  const [isEditing, setIsEditing] = useState(false)
  const [editedTitle, setEditedTitle] = useState(title)

  const onClickDelete = () => {
    deleteTodo(id)
  }

  const onChangeCheckbox = () => {
    toggleTodoComplete(id)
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

  const titleClassName = isChecked
    ? 'todo-title completed-todo'
    : 'todo-title'

  return (
    <li className="todo-item">
      <div className="todo-content">
        <input
          type="checkbox"
          className="todo-checkbox"
          checked={isChecked}
          onChange={onChangeCheckbox}
        />
        {isEditing ? (
          <input
            type="text"
            className="edit-todo-input"
            value={editedTitle}
            onChange={onChangeEditInput}
          />
        ) : (
          <p className={titleClassName}>{title}</p>
        )}
      </div>
      <div className="todo-actions">
        {isEditing ? (
          <button
            type="button"
            className="save-button"
            onClick={onClickSave}
          >
            Save
          </button>
        ) : (
          <button
            type="button"
            className="edit-button"
            onClick={onClickEdit}
          >
            Edit
          </button>
        )}
        <button
          type="button"
          className="delete-button"
          onClick={onClickDelete}
        >
          Delete
        </button>
      </div>
    </li>
  )
}

export default TodoItem
