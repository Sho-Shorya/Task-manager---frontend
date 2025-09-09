import React, { useContext } from 'react'
import { AuthContext } from '../../Context/AuthProvider'

const AllTasks = ({ data }) => {
  const [userData,setUserData] = useContext(AuthContext);

  return (
    <div id='AllTasks' className=' bg-[#1c1c1c] p-5 roumded-sm mt-6 h-70 w-full'>
      <div className='mt-1 flex flex-row justify-between py-2 px-3 bg-emerald-600 rounded w-full h-auto'>
        <h2 className='w-1/5 text-lg font-medium'>Employee name</h2>
        <h3 className='w-1/5 text-lg font-medium'>New Task</h3>
        <h5 className='w-1/5 text-lg font-medium'>Active task</h5>
        <h5 className='w-1/5 text-lg font-medium'>Completed</h5>
        <h5 className='w-1/5 text-lg font-medium'>failed</h5>
      </div>
      <div id='employeeTasksDiv' className='h-[80%] overflow-auto'>
        {userData.map((elem,idx) => {
          return (
            <div key={idx} className='mt-1 flex flex-row justify-between py-2 px-3 border-2 border-emerald-400 rounded w-full h-auto'>
              <h2 className='w-1/5 text-lg font-medium '>{elem.firstName}</h2>
              <h3 className='w-1/5 text-lg font-medium text-blue-600'>{elem.taskNumbers.newtask}</h3>
              <h5 className='w-1/5 text-lg font-medium text-yellow-600'>{elem.taskNumbers.active}</h5>
              <h5 className='w-1/5 text-lg font-medium text-emerald-600'>{elem.taskNumbers.completed}</h5>
              <h5 className='w-1/5 text-lg font-medium text-red-600'>{elem.taskNumbers.failed}</h5>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default AllTasks