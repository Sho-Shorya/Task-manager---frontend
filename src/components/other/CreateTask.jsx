import React, { useContext, useState } from 'react'
import { AuthContext } from '../../Context/AuthProvider';

const CreateTask = () => {
  const [userData,setUserData] = useContext(AuthContext);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('')
  const [date, setDate] = useState('')
  const [assignTo, setAssignTo] = useState('')
  const [category, setCategory] = useState('')
  const [newtask, setNewTask] = useState({})
  const clearInputs = () => {
    setTitle('')
    setDate('')
    setAssignTo('')
    setCategory('')
    setDescription('')
  }
  const submitHandler = (e) => {
    e.preventDefault()
    setNewTask({ title, date, category, description, active: false, newtask: true, completed: false, failed: false })
    const data = userData
    
    data.forEach(function(elem){
      // console.log(elem.tasks);
      if (assignTo == elem.firstName){
        console.log("hua!!!");
        
        elem.tasks.push(newtask)
        elem.taskNumbers.newtask = elem.taskNumbers.newtask+1;
        
      }
    })
    setUserData(data)
    console.log(data);
    clearInputs()
  }

  return (
    <div className='p-5 rounded-sm bg-[#1c1c1c] mt-5'>
      <form onSubmit={(e) => { submitHandler(e) }} className='rounded-sm h-full bg- flex justify-between items-start'>
        <div>
          <h3 className='mb-0.5 text-sm text-gray-300'>Task title</h3>
          <input
            value={title}
            onChange={(e) => { setTitle(e.target.value) }}
            className='min-w-[500px] border-[1px]  border-emerald rounded-sm p-1 outline-none bg-transparent mb-4' type="text" placeholder='Make a ui design' />
          <h3 className='mb-0.5 text-sm text-gray-300'>Date</h3>
          <input
            value={date}
            onChange={(e) => { setDate(e.target.value) }} className='min-w-[500px] border-[1px]  border-emerald rounded-sm p-1 outline-none bg-transparent mb-4' type="Date"></input>
          <h3 className='mb-0.5 text-sm text-gray-300'>Assign to...</h3>
          <input
            value={assignTo}
            onChange={(e) => { setAssignTo(e.target.value) }} className='min-w-[500px] border-[1px]  border-emerald rounded-sm p-1 outline-none bg-transparent mb-4' type='text' placeholder='employee name'></input>
          <h3 className='mb-0.5 text-sm text-gray-300'>Category</h3>
          <input
            value={category}
            onChange={(e) => { setCategory(e.target.value) }} className='min-w-[500px] border-[1px]  border-emerald rounded-sm p-1 outline-none bg-transparent mb-4' type='text' placeholder='design, dev, etc...'></input>
        </div>
        <div className='flex flex-col w-2/5 items-start'>
          <h3 className='mb-0.5 text-sm text-gray-300'>Discription</h3>
          <textarea
            value={description}
            onChange={(e) => { setDescription(e.target.value) }} className='w-full text-sm h-44 rounded-sm py-2 px-4 bg-transparent outline-none border-[1px] border-emerald'></textarea>
          <button className='w-full bg-emerald-500 hover:bg-emerald-600 rounded-sm py-2 hover:cursor-pointer mt-10'>Create Task</button>
        </div>
      </form>
    </div >
  )
}

export default CreateTask