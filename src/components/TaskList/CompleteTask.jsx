import React from 'react'

const CompleteTask = ({data}) => {
  return (
    <div className='flex-shrink-0 h-full w-[300px] bg-red-400 rounded-xl p-[20px]'>
      <div className='font-semibold text-sm flex items-center justify-between'>
        <h3 className='rounded-sm px-3 py-1 bg-red-600'>{data.category}</h3>
        <h4>{data.date}</h4>
      </div>
      <h2 className='mt-5 font-bold text-2xl'>{data.title}</h2>
      <p className='text-sm mt-2'>{data.description}</p>
      <div className=' mt-5 gap-2 flex flex-col'>
        <button className='bg-blue-400'>Completed</button>
      </div>
    </div>
  )
}

export default CompleteTask