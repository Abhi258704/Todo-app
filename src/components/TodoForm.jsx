import { useState } from 'react'
import { useTodo } from '../Context'

function TodoForm() {

    const [todo, setTodo] = useState("")
    const { addTodo } = useTodo()

    const add = (e) => {
        e.preventDefault()

        if (!todo) return

        addTodo({ todo, completed: false })

        setTodo("")
    }


    return (
        <form
            onSubmit={add}
            className="flex flex-col sm:flex-row items-center gap-3 w-full"
        >
            {/* Input */}
            <input
                className="flex-1 h-12 px-4 rounded-xl border border-gray-300 
               focus:outline-none focus:ring-2 focus:ring-indigo-400 
               placeholder-gray-400 text-gray-800 shadow-sm"
                type="text"
                placeholder="✍️ Enter a todo..."
                value={todo}
                onChange={(e) => setTodo(e.target.value)}
            />

            {/* Button */}
            <button
                className="bg-indigo-400 text-white px-6 h-12 rounded-xl 
               font-semibold shadow-md hover:bg-indigo-700 
               active:scale-95 transition-transform duration-200"
            >
                ➕ Add
            </button>
        </form>

    )
}

export default TodoForm
