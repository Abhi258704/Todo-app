import { useEffect, useState } from 'react'
import { TodoContext, TodoProvider } from "./Context"
import './App.css'
import Navbar from './components/Navbar'
import TodoForm from './components/TodoForm'
import TodoItem from './components/TodoItem'

function App() {
  const [todos, setTodos] = useState([])

  const addTodo = (todo) => {
    setTodos((prev) => [{ id: Date.now(), ...todo }, ...prev])
  }

  const updateTodo = (id, todo) => {
    setTodos((prev) => prev.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo)))
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => (todo.id !== id)))
  }

  const toggleComplete = (id) => {
    setTodos((prev) => prev.map((prevTodo) => prevTodo.id === id ? { ...prevTodo, completed: !prevTodo.completed } : prevTodo))
  }



  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todos"))

    if (todos && todos.length > 0) {
      setTodos(todos)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])




  return (
    <TodoProvider value={{ todos, addTodo, updateTodo, deleteTodo, toggleComplete }}>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex flex-col items-center">
        <div className="flex justify-center w-full px-4 mt-6">
          <div className="flex flex-col gap-6 w-full sm:w-3/4 md:w-1/2 lg:w-2/5 bg-white shadow-xl rounded-2xl border border-gray-200 p-6 sm:p-8">

            {/* Heading */}
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 text-center">
              Manage Your Todos ✅
            </h1>

            {/* Add Todo Form */}
            <div className="flex flex-col sm:flex-row gap-3">
              <TodoForm />
            </div>

            {/* Todos List */}
            <div className="flex flex-col gap-3 max-h-[400px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 divide-y divide-gray-200">
              {todos.length > 0 ? (
                todos.map((todo) => (
                  <div key={todo.id} className="pt-3 first:pt-0">
                    <TodoItem todo={todo} />
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center">No todos yet. Add one above!</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </TodoProvider>
  )

}

export default App
