import { useState, useEffect } from 'react'
import Navber from './components/navber'

function App() {

  const [todo, setTodo] = useState('')
  const [todos, setTodos] = useState([])
  const [editId, setEditId] = useState(null)
  const [editValue, setEditValue] = useState('')

  // Load todos from localStorage on mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos')
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos))
    }
  }, [])

  // Save todos to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const handleEdit = (id, currentTodo) => {
    setEditId(id)
    setEditValue(currentTodo)
  }

  const handleSaveEdit = (id) => {
    if (editValue.trim()) {
      setTodos(todos.map(item => 
        item.id === id ? { ...item, todo: editValue } : item
      ))
      setEditId(null)
      setEditValue('')
    }
  }

  const handleCancelEdit = () => {
    setEditId(null)
    setEditValue('')
  }

  const handleDelete = (id) => {
    setTodos(todos.filter(item => item.id !== id))
  }

  const handleToggleComplete = (id) => {
    setTodos(todos.map(item => 
      item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
    ))
  }

  const handleAdd = () => {
    if (todo.trim()) {
      setTodos([...todos, { id: Date.now(), todo: todo, isCompleted: false }])
      setTodo('')
    }
  }

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAdd()
    }
  }

  const completedCount = todos.filter(item => item.isCompleted).length
  const totalCount = todos.length


  return (
    <>
    <Navber/>
      <div className='container mx-auto my-5 rounded-xl p-8 bg-gradient-to-b from-orange-400 to-orange-300 min-h-[80vh]'>
        
        {/* Add Todo Section */}
        <div className="addtodo bg-white rounded-lg p-6 shadow-lg mb-8">
          <h2 className='text-2xl font-bold text-gray-800 mb-4'>Add a New ToDo</h2>
          <div className='flex gap-3'>
            <input 
              onChange={handleChange} 
              onKeyPress={handleKeyPress}
              value={todo} 
              type='text' 
              placeholder='Enter your task...'
              className='flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-violet-600 transition'
            />
            <button 
              onClick={handleAdd} 
              className='bg-violet-800 hover:bg-violet-950 px-8 py-3 text-white rounded-lg font-semibold transition transform hover:scale-105 active:scale-95'
            >
              Add
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div className='flex gap-6 mb-6'>
          <div className='bg-white rounded-lg p-4 shadow-md flex-1 text-center'>
            <p className='text-gray-600 font-semibold'>Total Tasks</p>
            <p className='text-3xl font-bold text-violet-800'>{totalCount}</p>
          </div>
          <div className='bg-white rounded-lg p-4 shadow-md flex-1 text-center'>
            <p className='text-gray-600 font-semibold'>Completed</p>
            <p className='text-3xl font-bold text-green-600'>{completedCount}</p>
          </div>
          <div className='bg-white rounded-lg p-4 shadow-md flex-1 text-center'>
            <p className='text-gray-600 font-semibold'>Remaining</p>
            <p className='text-3xl font-bold text-orange-600'>{totalCount - completedCount}</p>
          </div>
        </div>

        {/* Todos Section */}
        <div>
          <h1 className='text-2xl font-bold text-gray-800 mb-4'>Your ToDos</h1>
          
          {todos.length === 0 ? (
            <div className='bg-white rounded-lg p-12 shadow-md text-center'>
              <p className='text-gray-500 text-lg'>No todos yet! Add one to get started.</p>
            </div>
          ) : (
            <div className="todos space-y-3">
              {todos.map(item => (
                editId === item.id ? (
                  // Edit Mode
                  <div key={item.id} className='bg-white rounded-lg p-4 shadow-md flex items-center gap-4'>
                    <input 
                      type="checkbox" 
                      checked={item.isCompleted} 
                      onChange={() => handleToggleComplete(item.id)} 
                      className='w-5 h-5 cursor-pointer accent-violet-600'
                    />
                    <input 
                      type="text"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSaveEdit(item.id)}
                      className='flex-1 px-3 py-2 border-2 border-violet-400 rounded-md focus:outline-none focus:border-violet-600'
                      autoFocus
                    />
                    <button 
                      onClick={() => handleSaveEdit(item.id)} 
                      className='bg-green-600 hover:bg-green-700 px-4 py-2 text-white rounded-md text-sm font-semibold transition'
                    >
                      Save
                    </button>
                    <button 
                      onClick={handleCancelEdit} 
                      className='bg-gray-500 hover:bg-gray-600 px-4 py-2 text-white rounded-md text-sm font-semibold transition'
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  // Display Mode
                  <div key={item.id} className='todo flex items-center gap-4 bg-white rounded-lg p-4 shadow-md border-l-4 border-violet-800 hover:shadow-lg transition'>
                    <input 
                      type="checkbox" 
                      checked={item.isCompleted} 
                      onChange={() => handleToggleComplete(item.id)} 
                      className='w-5 h-5 cursor-pointer accent-violet-600'
                    />
                    <div className={`flex-1 text-lg ${item.isCompleted ? "line-through text-gray-400" : "text-gray-800"}`}>
                      {item.todo}
                    </div>
                    <div className="buttons flex gap-2">
                      <button 
                        onClick={() => handleEdit(item.id, item.todo)} 
                        className='bg-violet-800 hover:bg-violet-950 px-4 py-2 text-white rounded-md text-sm font-semibold transition'
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => handleDelete(item.id)} 
                        className='bg-red-600 hover:bg-red-700 px-4 py-2 text-white rounded-md text-sm font-semibold transition'
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default App
