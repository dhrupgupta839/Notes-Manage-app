import React, { useState } from 'react'
import {X} from 'lucide-react'

const App = () => {

  const submitHandler = (e) => {
    e.preventDefault()
  }

  const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')

  const [task, setTask] = useState([])

  const deleteNote=(idx)=>{
    const copyTask=[...task]
    copyTask.splice(idx,1)
    setTask(copyTask)
  }
  
  return (
    <div className='min-h-screen bg-black text-white lg:flex'>
      <form onSubmit={(e) => { 
        submitHandler(e)

        const copyTask=[...task]
        copyTask.push({title,detail})
        setTask(copyTask)
        setTitle('')
        setDetail('')
      }} 
      className='flex gap-4 lg:w-1/2 flex-col items-start p-10'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>

        <input
          type="text"
          placeholder='enter task heading'
          className='px-5 w-full font-medium py-2 border-2 outline-none rounded'
          value={title}
          onChange={(e)=>{
            setTitle(e.target.value)
          }}
        />

        <textarea
          placeholder='write details'
          className='px-5 w-full h-32 py-2 font-medium border-2 outline-none rounded'
          value={detail}
          onChange={(e)=>{
            setDetail(e.target.value)
          }}
        />
        <button className='bg-white text-black px-5 w-full py-2 rounded active:bg-gray-300'>ADD NOTE</button>
      </form>
      <div className='p-10 lg:border-l-2 lg:w-1/2'>
        <h1 className='text-4xl font-bold'>Your Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 m-5'>
          {task.map(function(elem,idx){
            return <div key={idx} className="relative flex justify-between flex-col items-start h-52 w-40 rounded-xl text-black pt-9 px-4 pb-4 bg-cover bg-[url('data:image/jpeg;base64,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')]">
              <div>
                <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
              <p className='mt-4 leading-tight text-xs font-semibold text-gray-500'>{elem.detail}</p>
              </div>
              <button onClick={()=>{
                deleteNote(idx)
              }} className='w-full bg-red-400 active:scale-95 text-white py-1 ml-1 text-xs rounded font-bold'>delete note</button>
            </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App