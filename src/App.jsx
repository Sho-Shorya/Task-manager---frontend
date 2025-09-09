import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { AuthContext } from './Context/AuthProvider'

const App = () => {
  const [user, setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null);
  const [userData,setUserData] = useContext(AuthContext);

  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')
    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser);
      setUser(userData)
      setLoggedInUserData(userData.data)
    }

  }, [])
  const handleLogin = (email, password) => {
    if (email == "admin@123" && password == "123") {
      setUser({ role: 'admin' })
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }))
    } else if (userData) {
      const employee = userData.find((e) => e.email == email && e.password == password)
      if (employee) {
        setUser({ role: 'employee' })
        setLoggedInUserData(employee)
      }
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: employee }))
    }
    else {
      alert("Invalid Credentials")
    }
  }

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ''}
      {user?.role === 'admin' ? <AdminDashboard changeUser={setUser} data={loggedInUserData} /> : ''}
      {user?.role === 'employee' ? <EmployeeDashboard changeUser={setUser} data={loggedInUserData} /> : ''}
    </>
  );

}

export default App