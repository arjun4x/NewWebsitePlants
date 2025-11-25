import { LoginButtonContext } from '@/app/context/loginButtonContext'
import React,{useContext} from 'react'

const Login = () => {
    const {loginShow,setloginShow} = useContext(LoginButtonContext)
    const handleLogin = () =>{
        setloginShow(!loginShow);
    }

      const handleClickOverLay = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget) setloginShow(false);
      };
  return (
<>

     <div  id="login-modal" className="fixed inset-0 bg-transparent backdrop-blur-sm flex items-center justify-center z-50" onClick={handleClickOverLay}>

  {/* Modal Content */}
  <div className="relative w-full max-w-md  bg-white rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 py-7 px-5">
    
    {/* Close Button */}
    <button
    type="button"
    //   onClick={() => document.getElementById('modal').classList.add('hidden')}
    onClick={handleLogin}
      className="absolute top-3 right-3 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white text-xl font-bold"
    >
      ✕
    </button>
    <div className="sm:mx-auto sm:w-full sm:max-w-sm">
      <img src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500" alt="Your Company" className="mx-auto h-10 w-auto" />
      <h2 className="mt-6 text-center text-2xl font-bold tracking-tight text-gray-900">Sign in to your account</h2>
    </div>
    <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-sm">
      <form action="#" method="POST" className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
          <div className="mt-2">
            <input id="email" type="email" name="email" required autoComplete="email" className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 sm:text-sm" />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
            <div className="text-sm">
              <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-500">Forgot password?</a>
            </div>
          </div>
          <div className="mt-2">
            <input id="password" type="password" name="password" required autoComplete="current-password" className="block w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 sm:text-sm" />
          </div>
        </div>
        <div>
          <button type="submit" className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
            Sign in
          </button>
        </div>
      </form>
      <p className="mt-6 text-center text-sm text-gray-600">
        Not a member?
        <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-500">Start a 14 day free trial</a>
      </p>
    </div>
  </div>
</div>

</>



  )
}

export default Login