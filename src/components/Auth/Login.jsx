import React, { useState } from 'react'

const Login = ({handleLogin}) => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const submitHandler = (e) =>{
        e.preventDefault()
        handleLogin(email, password);

        setEmail('')
        setPassword('')
    }

  return (
    <div className='flex h-screen w-screen items-center justify-center bg-[#111111]'>
        <div className='border-2 rounded-xl border-emerald-600 p-10 md:p-20 shadow-lg shadow-emerald-500/20'>
            <form onSubmit={(e) => {
                submitHandler(e)
            }} className='flex flex-col items-center justify-center space-y-4'>
                <h1 className='text-white text-3xl font-semibold mb-4'>Welcome Back</h1>
                
                <input 
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value)
                    }}
                    required 
                    className='outline-none bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full text-white placeholder:text-gray-500 transition-all focus:shadow-[0_0_15px_rgba(16,185,129,0.3)]' 
                    type="email" 
                    placeholder='Enter your email' 
                />
                
                <input 
                    value={password}
                    onChange={(e) => {
                        setPassword(e.target.value)
                    }}
                    required 
                    className='outline-none bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full text-white placeholder:text-gray-500 transition-all focus:shadow-[0_0_15px_rgba(16,185,129,0.3)]' 
                    type="password" 
                    placeholder='Enter your password' 
                />
                
                <button 
                    className='mt-7 text-white border-none outline-none !hover:bg-emerald-700 !bg-emerald-600 font-semibold text-lg py-2 px-8 w-full rounded-full transition-all active:scale-95' 
                    type="submit"
                >
                    Log in
                </button>
            </form>
        </div>
    </div>
  )
}

export default Login