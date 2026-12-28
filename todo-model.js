class Todo {
  constructor(text) { this.id = Date.now(); this.text = text; this.done = false; }
}
class TodoList {
  constructor() { #todos = []; }
  addTodo(text) { #todos.push(new Todo(text)); }
  removeTodo(id) { #todos = #todos.filter(t => t.id !== id); }
}
/**
 * @param {string} text - Vazifa matni
 * @returns {Todo} Yangi vazifa obyekti
 */
