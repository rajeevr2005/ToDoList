import React, { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [inputTask, setInputTask] = useState('');
  const [task, setTask] = useState(() => {
    let storedTasks = localStorage.getItem('tasks');
    return storedTasks ? JSON.parse(storedTasks) : [];
  });

  const HandleSubmit = () => {
    if (inputTask.trim() === '') {
      alert('Please enter a task');
      return;
    }
    setTask([...task, inputTask]);
    setInputTask('');
  }
  const HandleDelete = (index) => {
    const updatedTask = task.filter((t, i) => i !== index);
    setTask(updatedTask);
  }

  const keyenter=(e)=>{
    if(e.key==='Enter'){
      HandleSubmit();
    }
  }

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(task));
  }, [task]);


  return (
    <>
      <div className="w-full min-h-full flex justify-center bg-lime-100">
        <div className='w-4xl  min-h-full flex flex-col justify-center align-items-center '>
          <div className='mt-2'>
            <h1 className='text-3xl text-center'>Todo List</h1>
          </div>

          <div className='flex w-full gap-2 p-2 my-2'>
            <input type="text" placeholder='Add a new task' className='text-black w-full border ps-1' value={inputTask} onChange={(e) => setInputTask(e.target.value)} onKeyPress={(e) => keyenter(e)} />
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg shadow-md transition duration-300" onClick={HandleSubmit}>
              Submit
            </button>
          </div>

          {/* ------------Data Show------------- */}
          <div className=''>
            {
              task.map((t, index) => (
                <div className='flex flex-row gap-3'>
                  <div key={index} className='bg-gray-200 p-2 my-1 rounded-lg w-3xl'>
                    {t}

                  </div>
                  <div className='flex items-center justify-center'>
                    <button onClick={() => HandleDelete(index)} onKeyDown={(e) => { if (e.key === 'Delete') HandleDelete(index) }}
                      className="bg-red-500 text-white rounded-lg hover:bg-red-600 px-6 py-2" >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            }
          </div>

        </div>
      </div>
    </>

  )
}

export default App;
