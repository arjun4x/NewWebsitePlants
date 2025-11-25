'use client'
// import { LoginButtonContext } from "@/app/context/loginButtonContext";
import React, { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import {RegisterFormInputs} from '../Types/LoginTypes.types';
const Register: React.FC = () => {
//   const { RegisterShow, setRegisterShow } = useContext(LoginButtonContext);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormInputs>();

  // const password = watch("password", "");

  const onSubmit: SubmitHandler<RegisterFormInputs> = (data) => {
    console.log("Form submitted:", data);
    // TODO: call API to create account
  };

//   const handleCloseButton = () => {
//     setRegisterShow(!RegisterShow);
//   };

//   const handleClickOverLay = (e: React.MouseEvent<HTMLDivElement>) => {
//     if (e.target === e.currentTarget) setRegisterShow(false);
//   };

const [showVerify,setShowVerify] = useState<boolean>(false)


  const handleVerifyOtp = () =>{

  }

  const handleSendOtp = () =>{



  }

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 via-gray-50 to-gray-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-10 px-4">
  <div className="w-full max-w-2xl p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700">
    

    <h1 className="text-3xl font-extrabold text-center text-gray-900 dark:text-white mb-2">
      Create an Account
    </h1>
    <p className="text-center text-gray-500 dark:text-gray-400 text-sm mb-8">
      Join us and start your journey today.
    </p>

    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">


      <div className="flex gap-4">
        <div className="w-1/2">
          <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">
            First Name
          </label>
          <input
            type="text"
            {...register("FirstName")}
            placeholder="First Name"
            className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 
                       bg-gray-50 dark:bg-gray-700 dark:text-white focus:outline-none 
                       focus:ring-2 focus:ring-violet-500 transition"
          />
        </div>
        <div className="w-1/2">
          <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">
            Last Name
          </label>
          <input
            type="text"
            {...register("LastName")}
            placeholder="Last Name"
            className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 
                       bg-gray-50 dark:bg-gray-700 dark:text-white focus:outline-none 
                       focus:ring-2 focus:ring-violet-500 transition"
          />
        </div>
      </div>


      <div>
        <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">
          Email
        </label>
        <input
          type="email"
          {...register("email")}
          placeholder="name@company.com"
          className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 
                     bg-gray-50 dark:bg-gray-700 dark:text-white focus:outline-none 
                     focus:ring-2 focus:ring-violet-500 transition"
        />
      </div>


      <div>
        <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">
          Phone Number
        </label>
        <div className="flex gap-2">
          <input
            type="tel"
            {...register("phone")}
            placeholder="+91 9876543210"
            className="flex-1 p-3 rounded-lg border border-gray-300 dark:border-gray-600 
                       bg-gray-50 dark:bg-gray-700 dark:text-white focus:outline-none 
                       focus:ring-2 focus:ring-violet-500 transition"
          />
          <button
            type="button"
            onClick={handleSendOtp}
            className="px-4 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium transition"
          >
            Send OTP
          </button>
        </div>
      </div>


      {showVerify &&
      <div>
        <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">
          Enter OTP
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            {...register("otp")}
            placeholder="123456"
            maxLength={6}
            className="flex-1 p-3 rounded-lg border border-gray-300 dark:border-gray-600 
                       bg-gray-50 dark:bg-gray-700 dark:text-white tracking-widest text-center 
                       focus:outline-none focus:ring-2 focus:ring-violet-500 transition"
          />
          <button
            type="button"
            onClick={handleVerifyOtp}
            className="px-4 rounded-lg bg-green-600 hover:bg-green-700 text-white text-sm font-medium transition"
          >
            Verify
          </button>
        </div>
      </div>
      }


      <div>
        <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">
          Password
        </label>
        <input
          type="password"
          {...register("password")}
          placeholder="••••••••"
          className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 
                     bg-gray-50 dark:bg-gray-700 dark:text-white focus:outline-none 
                     focus:ring-2 focus:ring-violet-500 transition"
        />
      </div>


      <div>
        <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">
          Confirm Password
        </label>
        <input
          type="password"
          {...register("confirmPassword")}
          placeholder="••••••••"
          className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 
                     bg-gray-50 dark:bg-gray-700 dark:text-white focus:outline-none 
                     focus:ring-2 focus:ring-violet-500 transition"
        />
      </div>


      <div className="flex items-center">
        <input
          type="checkbox"
          {...register("terms")}
          className="w-4 h-4 border border-gray-300 rounded bg-gray-50 dark:bg-gray-700"
        />
        <label className="ml-2 text-sm text-gray-600 dark:text-gray-400">
          I accept the{" "}
          <a href="#" className="font-medium text-violet-600 hover:underline">
            Terms and Conditions
          </a>
        </label>
      </div>


      <button
        type="submit"
        className="w-full py-3 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-semibold text-base transition shadow-sm"
      >
        Create Account
      </button>
    </form>
  </div>
</div> 



    </>   


  )
}

export default Register;