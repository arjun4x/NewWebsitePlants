'use client'
import {createContext} from 'react'

export  const LoginButtonContext= createContext({
  RegisterShow: false,
  setRegisterShow: (value: boolean) => {},
  loginShow:false,
  setloginShow: (value: boolean) => {},
});

