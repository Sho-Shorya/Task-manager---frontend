import React from 'react'
import ActiveTask from './ActiveTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({data}) => {
  return (
    <div id='tasklist' className='flex flex-nowrap items-center justify-start overflow-x-auto rounded-sm h-[55%] gap-5 mt-10'>
      {data.tasks.map((e, idx)=>{
        if (e.active){
          return <ActiveTask data={e} key={idx} />
        }
        if (e.newtask){
          return <NewTask data={e} key={idx} />
        }
        if (e.completed){
          return <CompleteTask data={e} key={idx}/>
        }
        if (e.failed){
          return <FailedTask data={e} key={idx} />
        }
      })}
    </div>
  )
}

export default TaskList