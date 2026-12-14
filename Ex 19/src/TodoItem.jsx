import styles from "./TodoItem.module.css";

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className={styles.item}>
      <div className={styles.leftSection}>
        <input
          type="checkbox"
          className={styles.checkbox}
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span
          className={`${styles.text} ${
            todo.completed ? styles.completed : ""
          }`}
        >
          {todo.text}
        </span>
      </div>

      {todo.completed && (
        <button
          type="button"
          className={styles.deleteButton}
          onClick={() => onDelete(todo.id)}
        >
          Delete
        </button>
      )}
    </div>
  );
}

export default TodoItem;