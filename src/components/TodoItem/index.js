import {useState} from 'react'
import './index.css'

const TodoItem = props => {
  const {
    todoDetails,
    todoItem,
    deleteTodo,
    deleteTodoList,
    toggleTodoComplete,
    onClickCheckboxInput,
    updateTodoTitle,
    onEditedTask,
  } = props

  const details = todoDetails || todoItem || {}
  const {id, title, isChecked = false} = details

  const onDelete = deleteTodo || deleteTodoList
  const onToggle = toggleTodoComplete || onClickCheckboxInput
  const onUpdate = updateTodoTitle || onEditedTask

  const [isEditing, setIsEditing] = useState(false)
  const [editedTitle, setEditedTitle] = useState(title)

  const onClickDelete = () => {
    if (onDelete) {
      onDelete(id)
    }
  }

  const onChangeCheckbox = () => {
    if (onToggle) {
      onToggle(id)
    }
  }

  const onClickEdit = () => {
    setEditedTitle(title)
    setIsEditing(true)
  }

  const onClickSave = () => {
    const trimmedTitle = editedTitle.trim()
    if (trimmedTitle !== '' && onUpdate) {
      onUpdate(id, trimmedTitle)
    }
    setIsEditing(false)
  }

  const onChangeEditInput = event => {
    setEditedTitle(event.target.value)
  }

  const titleClassName = isChecked
    ? 'todo-title completed-todo'
    : 'todo-title'
  const titleStyle = isChecked ? {textDecoration: 'line-through'} : undefined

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
            placeholder="Edit Title"
            value={editedTitle}
            onChange={onChangeEditInput}
          />
        ) : (
          <p className={titleClassName} style={titleStyle}>
            {title}
          </p>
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
