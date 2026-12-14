import TodoItem from "./TodoItem.jsx";
import styles from "./TodoList.module.css";

function TodoList({ todos, onToggleTodo, onDeleteTodo }) {
  return (
    <div className={styles.list}>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggleTodo}
          onDelete={onDeleteTodo}
        />
      ))}
    </div>
  );
}

export default TodoList;