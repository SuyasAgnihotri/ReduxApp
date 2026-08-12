

import './App.css'
import AddTodo from './components/AddTodo'
import Todos from './components/Todos'

function App() {
  
  return (
    <div className="min-h-screen bg-zinc-900 pb-16">
      <h1 className="text-white text-3xl font-bold text-center pt-12 tracking-tight">
        Created with <span className="text-indigo-500">Redux Toolkit</span>
      </h1>
      <AddTodo />
      <Todos />
    </div>
  )
}

export default App
