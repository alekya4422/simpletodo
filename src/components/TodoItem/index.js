import {useState} from 'react'
import './index.css'

const TodoItem = props => {
  const {
    todoDetails,
    todoItem,
    isEditing: isEditingProp,
    editText: editTextProp,
    onChangeEditText,
    onEdit,
    onSave,
    onDelete,
    deleteTodo,
    deleteTodoList,
    onToggle,
    toggleTodoComplete,
    onClickCheckboxInput,
    updateTodoTitle,
    onEditedTask,
    editTodoItem,
    saveTodoItem,
  } = props

  const details = todoDetails || todoItem || {}
  const {id} = details
  const title = details.title !== undefined ? details.title : details.text || ''
  const isChecked =
    details.isChecked !== undefined
      ? details.isChecked
      : details.completed !== undefined
        ? details.completed
        : false

  const onDeleteHandler = onDelete || deleteTodo || deleteTodoList
  const onToggleHandler = onToggle || toggleTodoComplete || onClickCheckboxInput
  const onUpdateHandler = saveTodoItem || updateTodoTitle || onEditedTask

  const isParentControlled = typeof isEditingProp === 'boolean'
  const isItemControlled = details.isEdited !== undefined

  const [isEditingState, setIsEditingState] = useState(
    details.isEdited === false,
  )
  const [editedTitleState, setEditedTitleState] = useState(title)

  const isEditing = isParentControlled
    ? isEditingProp
    : isItemControlled
      ? details.isEdited === false
      : isEditingState

  const editedTitle = isParentControlled
    ? editTextProp !== undefined
      ? editTextProp
      : title
    : editedTitleState

  const onClickDelete = () => {
    if (onDeleteHandler) {
      onDeleteHandler(id)
    }
  }

  const onChangeCheckbox = () => {
    if (onToggleHandler) {
      onToggleHandler(id)
    }
  }

  const onClickEdit = () => {
    if (editTodoItem) {
      editTodoItem(id)
    }

    if (isParentControlled && onEdit) {
      onEdit(details)
      return
    }

    setEditedTitleState(title)
    setIsEditingState(true)
  }

  const onClickSave = () => {
    const trimmedTitle = editedTitle.trim()

    if (isParentControlled && onSave) {
      onSave(id)
      return
    }

    if (trimmedTitle !== '' && onUpdateHandler) {
      onUpdateHandler(id, trimmedTitle)
    }

    if (!isItemControlled) {
      setIsEditingState(false)
    }
  }

  const onChangeEditInput = event => {
    if (isParentControlled && onChangeEditText) {
      onChangeEditText(event)
      return
    }
    setEditedTitleState(event.target.value)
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
