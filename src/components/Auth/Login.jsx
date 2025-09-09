import React, { useState } from 'react'

const Login = ({handleLogin}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const clearform = () => {
    setEmail("")
    setPassword("")
  }
  const submitHandler = (e) => {
    e.preventDefault()
    handleLogin(email,password)
    clearform()
  }
  return (
    <div className='h-screen w-screen flex items-center justify-center'>
      <div className='rounded p-20 border-2 border-emerald-600'>
        <form onSubmit={submitHandler} className='flex flex-col'>
          <input value={email} onChange={(e) => { setEmail(e.target.value) }} required id='user-email' className='text-white bg-transparent outline-none border-2 border-emerald-600 py-4 px-5 text-xl rounded-full placeholder:text-gray-400' type="email" placeholder='Enter your email' />
          <input value={password} onChange={(e) => { setPassword(e.target.value) }} required id='user-password' className='text-white bg-transparent outline-none border-2 border-emerald-600 py-4 px-5 text-xl rounded-full mt-3 placeholder:text-gray-400' type="password" placeholder='Enter password' />
          <button className='text-white outline-none bg-emerald-600 py-4 px-5 text-xl rounded-full mt-5'>Log in</button>
        </form>
      </div>
    </div>
  )
}

export default Login