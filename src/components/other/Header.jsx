import React, { useState } from 'react'
import { setLocalStorage } from '../../utils/LocalStorage'

const Header = (props) => {
  const [popup, setPopup] = useState(false)

  const logOutUser = () => {
    localStorage.setItem('loggedInUser', '')
    props.changeUser('')
    
  }
  const popupFunc = (e) => {
    setPopup(!popup);
  }
  return (
    <div className=' flex items-end justify-between'>
      <h1 className='text-2xl font-medium'>hello <br /><span className='font-semibold text-4xl'>Admin👋</span></h1>
      <button onClick={popupFunc} className='hover:cursor-pointer bg-red-600 text-white px-5 py-2 rounded-sm text-lg font-medium'>Log Out</button>
      {popup ? (<div onClick={popupFunc}  className='font-semibold absolute flex justify-center items-center top-0 bottom-0 left-0 right-0 h-screen w-[99%] bg-[#00000090] text-white'>
        <div onClick={(e)=>{e.stopPropagation()}} className='h-[200px] w-[250px] text-xl rounded-lg bg-red-600 flex gap-5 flex-col justify-center items-center'>
          <h1 className='text-2xl'>Confirm logout?</h1>
          <div className='flex gap-4'>
            <button onClick={logOutUser} className=' hover:cursor-pointer outline-solid p-2 rounded-sm outline-emerald-200'>Logout</button>
            <button onClick={popupFunc}  className='hover:cursor-pointer active:text-red-300'>Cancel</button>
          </div>
        </div>
      </div>) : ''}
    </div>
  )
}

export default Header