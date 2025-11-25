'use client'
import React,{useState} from 'react'
import { LoginButtonContext } from './loginButtonContext'



const LoginButtonContextMain = ({children}:any) => {

    const [loginShow,setloginShow] = useState(false);
    const [RegisterShow,setRegisterShow] = useState(false);


  return (
   <LoginButtonContext.Provider value={{loginShow,setloginShow,RegisterShow,setRegisterShow}}
   >
   {children}
   </LoginButtonContext.Provider>
  )
}

export default LoginButtonContextMain