import React from 'react'

const TaskListNumber = ({data}) => {
  return (
    <div className='flex mt-10 justify-between gap-5 screen'>
      <div className='h-35 rounded-sm w-[45%] py-6 px-9 bg-red-400'>
        <h2 className='text-3xl font-medium'>{data.taskNumbers.active}</h2>
        <h3 className='text-xl font-semibold'>Active task</h3>
      </div>
      <div className='h-35 rounded-sm w-[45%] py-6 px-9 bg-blue-400'>
        <h2 className='text-3xl font-medium'>{data.taskNumbers.newtask}</h2>
        <h3 className='text-xl font-semibold'>New task</h3>
      </div>
      <div className='h-35 rounded-sm w-[45%] py-6 px-9 bg-green-400'>
        <h2 className='text-3xl font-medium'>{data.taskNumbers.completed}</h2>
        <h3 className='text-xl font-semibold'>Completed task</h3>
      </div>
      <div className='h-35 rounded-sm w-[45%] py-6 px-9 bg-yellow-400'>
        <h2 className='text-3xl font-medium'>{data.taskNumbers.failed}</h2>
        <h3 className='text-xl font-semibold'>Failed task</h3>
      </div>
    </div>
  )
}

export default TaskListNumber