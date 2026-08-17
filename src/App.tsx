import { ThemeProvider, useTheme } from './contexts/ThemeContext'
import TodoList from './components/TodoList'
import TodoApp from './components/TodoApp'
import './App.css'

function ThemedApp() {
  const { theme, toggleTheme } = useTheme();

  const styles: React.CSSProperties = {
    background: theme === "dark" ? "#1f2937" : "#ffffff",
    color: theme === "dark" ? "#f9fafb" : "#111827",
    minHeight: "100vh",
    padding: "20px",
    fontFamily: "system-ui, sans-serif",
    transition: "background 0.2s, color 0.2s",
  };

  return (
    <div style={styles}>
      <button onClick={toggleTheme} style={{ marginBottom: "20px", padding: "8px 16px" }}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
      <h1>WS101 — Week 3 Lab</h1>
      <h2>Typed Hooks & State</h2>
      
      <h3>Task 4: useFetch Hook (Todo List)</h3>
      <TodoList />
      
      <hr style={{ margin: "40px 0" }} />
      
      <h3>Task 5: useReducer Hook</h3>
      <TodoApp />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <ThemedApp />
    </ThemeProvider>
  );
}

export default App;
