import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { AuthContext } from './context/AuthProvider'
import { useCallback } from 'react';

const App = () => {
  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const { userData: authData } = useContext(AuthContext);

  // Restore login from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('loggedInUser');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.role === 'admin') {
        setUser('admin');
      } else if (parsed.role === 'employee' && parsed.data && authData?.employees) {
        setUser('employee');
        setLoggedInUserData(parsed.data);
      }
    }
  }, [authData]);

  const handleLogin = useCallback((email, password) => {
    if (email === 'admin@example.com' && password === '123') {
      setUser('admin');
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }));
    } else if (authData?.employees) {
      const employee = authData.employees.find((e) => e.email === email && e.password === password);
      if (employee) {
        setUser('employee');
        setLoggedInUserData(employee);
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: employee }));
      } else {
        alert("Invalid employee credentials");
      }
    } else {
      alert("Employee data not loaded yet. Try again.");
    }
  }, [authData]);

  return (
    <>
      {/* 1. If no user is logged in, show Login */}
      {!user ? <Login handleLogin={handleLogin} /> : null}

      {/* 2. Admin Dashboard Logic */}
      {user === 'admin' ? <AdminDashboard changeUser={setUser} /> : null}

      {/* 3. Employee Dashboard Logic - Only render if user is employee AND data is loaded */}
      {user === 'employee' ? (
        loggedInUserData ? (
          <EmployeeDashboard changeUser={setUser} data={loggedInUserData} />
        ) : (
          <div className="h-screen w-full flex items-center justify-center text-white">Loading...</div>
        )
      ) : null}
    </>
  )
}

export default App
