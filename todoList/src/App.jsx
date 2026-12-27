
import React, { useState, useEffect } from 'react'
import './App.css'

function App() {

  const [inputTask, setInputTask] = useState('');

  const [task, setTask] = useState(() => {
    const storedTasks = localStorage.getItem('tasks');
    return storedTasks ? JSON.parse(storedTasks) : [];
  });


  const HandleSubmit = () => {

    if (inputTask.trim() === '') {
      alert('Please enter a task');
      return;
    }

    setTask([...task, inputTask.trim()]);
    setInputTask('');
  }

  const HandleDelete = (index) => {

    const updatedTask = task.filter((t, i) => i !== index);
    setTask(updatedTask);
  }


  const keyenter = (e) => {
    if (e.key === 'Enter') {
      HandleSubmit();
    }
  }

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(task));
  }, [task]);


  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-lime-100 to-green-100 px-4 py-10">

      <div className="w-full max-w-2xl mx-auto bg-white shadow-xl rounded-2xl p-5 sm:p-8">

        <div className="text-center mb-8">

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">
            Todo List
          </h1>

          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            Organize your daily tasks
          </p>

        </div>


        <div className="flex flex-col sm:flex-row gap-3 mb-6">

          <input
            type="text"
            placeholder="Add a new task..."
            className="w-full min-w-0 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800"
            value={inputTask}
            onChange={(e) => setInputTask(e.target.value)}
            onKeyDown={keyenter}
          />

          <button
            onClick={HandleSubmit}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition duration-300"
          >
            + Add Task
          </button>

        </div>


        {/* Task Heading */}
        <div className="flex justify-between items-center mb-3">

          <h2 className="text-lg font-semibold text-gray-700">
            Your Tasks
          </h2>

          <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
            {task.length} Tasks
          </span>

        </div>


        {/* Display Tasks */}
        <div className="space-y-3">

          {task.length === 0 ? (

            <div className="text-center py-10 bg-gray-50 rounded-xl border border-dashed border-gray-300">

              <p className="text-gray-400 text-sm">
                No tasks added yet!
              </p>

              <p className="text-gray-400 text-xs mt-1">
                Add your first task above.
              </p>

            </div>

          ) : (

            task.map((t, index) => (

              <div
                key={index}
                className="flex items-center gap-3 bg-gray-50 border border-gray-200 p-3 rounded-xl hover:shadow-sm transition"
              >

                <span className="flex-1 min-w-0 text-gray-700 break-words">
                  {t}
                </span>

                <button
                  onClick={() => HandleDelete(index)}
                  className="shrink-0 bg-red-500 hover:bg-red-600 text-white px-3 sm:px-5 py-2 rounded-lg text-sm font-medium transition"
                >
                  Delete
                </button>

              </div>

            ))

          )}

        </div>


        {/* Footer */}
        <div className="mt-6 text-center text-xs text-gray-400">
          Your tasks are saved automatically.
        </div>

      </div>

    </div>
  )
}

export default App
