'use client'

import React,{useContext} from 'react'
import { LoginButtonContext } from '@/app/context/loginButtonContext'
import Link from 'next/link'


const LoginSection = () => {

    const {loginShow,setloginShow
      // ,RegisterShow,setRegisterShow
    } = useContext(LoginButtonContext)

    // const handleRegister = () =>{setRegisterShow(!RegisterShow)}
    const handleLogin = () =>{
      debugger
      setloginShow(!loginShow)
    }


  return (
   <div className="flex items-center space-x-4">
    <Link  href="/Register" className="px-4 py-2 rounded-lg text-indigo-600 font-semibold border border-indigo-600 hover:bg-indigo-50 transition"
    //  onClick={handleRegister}
     >
   Register
    </Link>
    
    <button className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-semibold shadow hover:bg-indigo-700 transition"onClick={handleLogin}>
         Login
    </button>
  </div>
  )
}

export default LoginSection