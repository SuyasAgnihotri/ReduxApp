import React, {useState} from 'react'
import {useDispatch} from 'react-redux'
import {addTodo} from '../features/todo/todoSlice' 

function AddTodo() {

    const [input, setInput] = useState('')
    const dispatch = useDispatch()

    const addTodoHandler = (e) => {
        e.preventDefault()
        dispatch(addTodo(input))
        setInput('')
    }

  return (
    <form onSubmit={addTodoHandler} className="flex gap-3 mt-12 max-w-xl mx-auto px-4">
      <input
        type="text"
        className="flex-1 bg-gray-800 rounded-lg border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-900 text-base outline-none text-gray-100 py-2.5 px-4 leading-8 transition-colors duration-200 ease-in-out placeholder:text-gray-500"
        placeholder="Enter a Todo..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        type="submit"
        className="text-white bg-indigo-600 border-0 py-2.5 px-6 focus:outline-none focus:ring-2 focus:ring-indigo-400 hover:bg-indigo-500 active:scale-95 rounded-lg text-base font-medium transition-all duration-150 shadow-lg shadow-indigo-900/30"
      >
        Add Todo
      </button>
    </form>
  )
}

export default AddTodo