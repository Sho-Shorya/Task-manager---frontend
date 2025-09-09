import React from 'react'
import Header from '../other/header'
import CreateTask from '../other/CreateTask'
import AllTasks from '../other/AllTasks'
import { Input } from 'postcss'


const AdminDashboard = (props) => {
  
  return (
    <div id='adminDashboard' className='h-screen w-full p-10'>
      <Header changeUser={props.changeUser} />
      <CreateTask />
      <AllTasks data={props.data}/>
    </div >
  )
}

export default AdminDashboard