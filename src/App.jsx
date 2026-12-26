
import { useState } from "react"
import {X, NotebookPen} from 'lucide-react'

const App = () => {

   const [title, setTitle] = useState('')
   const [details, setDetails] = useState('')

   const [task, setTask] = useState([])
   
   const taskData = () =>{
 const copyTask = [...task]
copyTask.push({title, details})
setTask(copyTask)
  }
  const handleSubmit=(e)=>{
   e.preventDefault()
   taskData()
   setTitle('')
   setDetails('')
  }

  const deleteNote= (index) =>{
      const copyTask = [...task]
      copyTask.splice(index, 1)
      setTask(copyTask)
  }

 
  return (
   
  <>
    <div className='bg-black lg:h-screen text-white lg:flex justify-between' >
      <div className=" flex flex-col lg:w-1/2 p-10">
      <h2 className='text-4xl font-bold'>Add Notes</h2>
       <form 
       onSubmit={(e)=>{
        handleSubmit(e)
      
       }}
       className='flex  flex-col items-start py-5 gap-4'>

       {/* Input for heading of notes */}
         <input 
        type="text" 
        placeholder='Enter Notes Heading'
        className='px-5 py-2 border-2 rounded w-full outline-none font-medium '
        value={title}
        onChange={(e) =>{
         setTitle( e.target.value)

        }}
        required
        />

         {/* Input for notes content */}
        <textarea  
        type="text"
         placeholder='Write Details here...' 
         name='' 
         id=''
         className='px-5 py-2  h-32 border-2 rounded w-full outline-none font-medium'
           value={details}
        onChange={(e) =>{
         setDetails( e.target.value)
        }}
        required
         />
         {/* Submit button */}
         <button className='bg-white text-black px-5 py-2 rounded w-full  font-medium
         active:scale-95'
         >Add Notes</button>
     </form>

     {/* Notes Card Section */}
     </div>

       <div className='flex flex-col p-10 lg:w-2/3 lg:border-l-2'>

       <h2 className='text-4xl font-bold'>Recent Notes</h2>
       <div className='flex flex-wrap items-start justify-start gap-5 mt-5 h-full
      overflow-auto scrollbar-none'>
       
     
       {task.length === 0 ? (

        <div className="flex w-full justify-center">
          <div className="flex flex-col items-center justify-center mt-20 text-white">

            <NotebookPen size={70} strokeWidth={1.2} />

            <h2 className="text-2xl font-semibold mt-5">
                No notes yet!
            </h2>

            <p className="text-white mt-2">
                Start creating your first note.
            </p>

        </div>
        </div>

    ) : ( task.map((item, index)=>{
        return(
          <div 
          key={index}
          className='bg-cover w-48 h-52 rounded-xl py-10 px-6 
           relative 
          bg-[url("https://static.vecteezy.com/system/resources/previews/010/793/873/non_2x/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png")]'>
            <h2 className="absolute text-black right-5 top-7 font-bold active:scale-75"
             onClick={()=>{
              deleteNote(index)
             }}><X size={15} /></h2>
            <h3 className="  text-black text-xl font-bold leading-tight">{item.title}</h3>
            <p className=" text-gray-500 font-bold leading-tight my-2
            break-all whitespace-normal overflow-hidden h-full overflow-y-auto
            scrollbar-none cursor-pointer">{item.details}</p>
          </div>
        )
      }))}
         
       </div>
       </div>
    </div>
  </>
  )
}

export default App
