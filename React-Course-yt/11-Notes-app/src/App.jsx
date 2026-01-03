import React, { use, useState } from 'react'
import { X } from 'lucide-react';

const App =  () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault();
    console.log(title, details);
    
    const copyTask = [...task];
    copyTask.push({title, details})
    setTask(copyTask); 
    

    setTitle(''); 
    setDetails('');
  }

  const deletehop = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  }
  

  return (
    <div className='h-screen lg:flex  bg-black text-white  '>
      <form onSubmit={(e) =>{
        submitHandler(e)
      }}  className='flex  lg:w-1/2 items-start flex-col gap-5 p-10'>
        <h1 className='text-3xl font-bold'>Add Notes</h1>
        
        {/* phela Input */}
        <input 
        className=" px-5 py-2 w-full font-medium outline-none border-2 border-gray-700 rounded" 
        type="text" 
        placeholder='Enter Notes Headings' 
        value={title} 
        onChange={(e) => 
          setTitle(e.target.value)} />
        
        {/* dusra Input */}
        <textarea 
        className='px-5 py-2 h-32 w-full border-2 font-medium outline-none border-gray-700 rounded' 
        type="text" 
        placeholder="Write Details"
        value={details}
        onChange={(e) => {
          setDetails(e.target.value)
        }}  />
        

        <button 
        className='px-5 py-2 w-full font-medium items-start flex-row outline-none bg-white text-black rounded'>
          Add Note
        </button>
      </form>
      <div className=' lg:border-l-2 lg:w-1/2 p-10'>

        <h1 className='text-3xl font-bold'>Recent Notes</h1>
        <div className='flex gap-5 mt-5 flex-wrap items-start text-black  overflow-auto h-full'>

          {task.map(function(elem, idx){
            return(<div  key={idx} className='flex justify-between flex-col relative items-start h-52  w-40 rounded-2xl bg-cover text-black p-7 bg-[url("https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png")] '>
              <div>
              <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
              <p className='mt-4 leading-tight font-medium text-gray-500 text-xl'>{elem.details}</p>
              </div>
              <button onClick={() =>{
                deletehop(idx)
              }} className='w-full bg-red-500 text-white rounded-2xl p-1'>Delete</button>
            </div>)
          })}
        </div>
      </div>
    </div>
  )
}

export default App