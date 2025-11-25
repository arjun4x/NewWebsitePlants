import { LoginButtonContext } from "@/app/context/loginButtonContext";
import React, { useContext } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import {RegisterFormInputs} from '../../Types/LoginTypes.types'
const Register: React.FC = () => {
  const { RegisterShow, setRegisterShow } = useContext(LoginButtonContext);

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

  const handleCloseButton = () => {
    setRegisterShow(!RegisterShow);
  };

  const handleClickOverLay = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) setRegisterShow(false);
  };

  const handleVerifyOtp = () =>{

  }

  const handleSendOtp = () =>{

  }

  return (
    // <div
    //   id="modal"
    //   className="fixed inset-0 bg-transparent backdrop-blur-sm flex items-center justify-center z-50"
    //   onClick={handleClickOverLay}
    // >
    //   <div
    //     className="relative w-full max-w-md bg-white rounded-lg shadow dark:bg-gray-800 dark:border-gray-700"
    //     onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside modal
    //   >
    //     {/* Close Button */}
    //     <button
    //       type="button"
    //       onClick={handleCloseButton}
    //       className="absolute top-3 right-3 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white text-xl font-bold"
    //     >
    //       ✕
    //     </button>

    //     <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
    //       <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
    //         Create an account
    //       </h1>

    //       <form
    //         onSubmit={handleSubmit(onSubmit)}
    //         className="space-y-4 md:space-y-6"
    //       >
    //         {/* Email */}
            
    //         <div className="flex gap-4">  
    //           <div>
    //           <label
    //             htmlFor="FirstName"
    //             className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
    //           >
    //             First Name
    //           </label>
    //           <input
    //             type="name"
    //             id="FirstName"
    //             {...register("FirstName", {
    //               required: "FirstName is required",
    //               // pattern: {
    //               //   value: /^\S+@\S+$/i,
    //               //   message: "Invalid email address",
    //               // },
    //                  minLength: {
    //                 value: 2,
    //                 message: "Name must be at least 2 characters",
    //               },
    //             })}
    //             placeholder="First Name"
    //             className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
    //                        focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 
    //                        dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
    //           />
    //           {errors.FirstName && (
    //             <p className="mt-1 text-sm text-red-500">{errors.FirstName.message}</p>
    //           )}
    //         </div>
    //           <div>
    //           <label
    //             htmlFor="LastName"
    //             className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
    //           >
    //             Last Name
    //           </label>
    //           <input
    //             type="name"
    //             id="LastName"
    //             {...register("LastName", {
    //               required: "LastName is required",
    //               // pattern: {
    //               //   value: /^\S+@\S+$/i,
    //               //   message: "Invalid email address",
    //               // },
    //                  minLength: {
    //                 value: 2,
    //                 message: "Name must be at least 2 characters",
    //               },
    //             })}
    //             placeholder="Last Name"
    //             className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
    //                        focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 
    //                        dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
    //           />
    //           {errors.LastName && (
    //             <p className="mt-1 text-sm text-red-500">{errors.LastName.message}</p>
    //           )}
    //         </div>
    //         </div>
           




    //         <div>
    //           <label
    //             htmlFor="email"
    //             className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
    //           >
    //             Your email
    //           </label>
    //           <input
    //             type="email"
    //             id="email"
    //             {...register("email", {
    //               required: "Email is required",
    //               pattern: {
    //                 value: /^\S+@\S+$/i,
    //                 message: "Invalid email address",
    //               },
    //             })}
    //             placeholder="name@company.com"
    //             className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
    //                        focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 
    //                        dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
    //           />
    //           {errors.email && (
    //             <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
    //           )}
    //         </div>

    //         {/* Password */}
    //         <div>
    //           <label
    //             htmlFor="password"
    //             className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
    //           >
    //             Password
    //           </label>
    //           <input
    //             type="password"
    //             id="password"
    //             {...register("password", {
    //               required: "Password is required",
    //               minLength: {
    //                 value: 6,
    //                 message: "Password must be at least 6 characters",
    //               },
    //             })}
    //             placeholder="••••••••"
    //             className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
    //                        focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 
    //                        dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
    //           />
    //           {errors.password && (
    //             <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>
    //           )}
    //         </div>

    //         {/* Confirm Password */}
    //         <div>
    //           <label
    //             htmlFor="confirm-password"
    //             className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
    //           >
    //             Confirm password
    //           </label>
    //           <input
    //             type="password"
    //             id="confirm-password"
    //             {...register("confirmPassword", {
    //               required: "Please confirm your password",
    //               validate: (value) =>
    //                 value === password || "Passwords do not match",
    //             })}
    //             placeholder="••••••••"
    //             className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
    //                        focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 
    //                        dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
    //           />
    //           {errors.confirmPassword && (
    //             <p className="mt-1 text-sm text-red-500">
    //               {errors.confirmPassword.message}
    //             </p>
    //           )}
    //         </div>

    //         {/* Terms */}
    //         <div className="flex items-start">
    //           <div className="flex items-center h-5">
    //             <input
    //               id="terms"
    //               type="checkbox"
    //               {...register("terms", {
    //                 required: "You must accept the terms",
    //               })}
    //               className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 
    //                          focus:ring-primary-300 dark:bg-gray-700 dark:border-gray-600"
    //             />
    //           </div>
    //           <div className="ml-3 text-sm">
    //             <label
    //               htmlFor="terms"
    //               className="font-light text-gray-500 dark:text-gray-300"
    //             >
    //               I accept the{" "}
    //               <a
    //                 href="#"
    //                 className="font-medium text-primary-600 hover:underline dark:text-primary-500"
    //               >
    //                 Terms and Conditions
    //               </a>
    //             </label>
    //             {errors.terms && (
    //               <p className="mt-1 text-sm text-red-500">{errors.terms.message}</p>
    //             )}
    //           </div>
    //         </div>

    //         {/* Submit */}
    //         <button
    //           type="submit"
    //           className="w-full bg-violet-600 rounded-lg text-sm px-5 py-2.5 text-center"
    //         >
    //           Create an account
    //         </button>

    //         <p className="text-sm font-light text-gray-500 dark:text-gray-400">
    //           Already have an account?{" "}
    //           <a
    //             href="#"
    //             className="font-medium text-primary-600 hover:underline dark:text-primary-500"
    //           >
    //             Login here
    //           </a>
    //         </p>
    //       </form>
    //     </div>
    //   </div>
    // </div>
    <>
    <div
  id="modal"
  className="fixed inset-0 bg-transparent backdrop-blur-sm flex items-center justify-center z-50"
  onClick={handleClickOverLay}
>
  <div
    className="relative w-full max-w-md bg-white rounded-lg shadow dark:bg-gray-800 dark:border-gray-700"
    onClick={(e) => e.stopPropagation()}
  >
    {/* Close Button */}
    <button
      type="button"
      onClick={handleCloseButton}
      className="absolute top-3 right-3 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white text-xl font-bold"
    >
      ✕
    </button>

    <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
      <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
        Create an account
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 md:space-y-6">

        {/* First + Last Name */}
        <div className="flex gap-4">
          {/* First Name */}
          <div className="w-1/2">
            <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              First Name
            </label>
            <input
              type="text"
              {...register("FirstName", { required: "First name is required" })}
              placeholder="First Name"
              className="w-full p-2.5 rounded-lg border bg-gray-50 dark:bg-gray-700 dark:text-white"
            />
            {errors.FirstName && (
              <p className="text-sm text-red-500">{errors.FirstName.message}</p>
            )}
          </div>
          {/* Last Name */}
          <div className="w-1/2">
            <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Last Name
            </label>
            <input
              type="text"
              {...register("LastName", { required: "Last name is required" })}
              placeholder="Last Name"
              className="w-full p-2.5 rounded-lg border bg-gray-50 dark:bg-gray-700 dark:text-white"
            />
            {errors.LastName && (
              <p className="text-sm text-red-500">{errors.LastName.message}</p>
            )}
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
            Email
          </label>
          <input
            type="email"
            {...register("email", { required: "Email is required" })}
            placeholder="name@company.com"
            className="w-full p-2.5 rounded-lg border bg-gray-50 dark:bg-gray-700 dark:text-white"
          />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        {/* Phone + OTP */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
            Phone Number
          </label>
          <div className="flex gap-2">
            <input
              type="tel"
              {...register("phone", { required: "Phone is required" })}
              placeholder="+91 9876543210"
              className="flex-1 p-2.5 rounded-lg border bg-gray-50 dark:bg-gray-700 dark:text-white"
            />
            <button
              type="button"
              onClick={handleSendOtp} // backend call
              className="px-4 py-2 rounded-lg bg-violet-600 text-white text-sm"
            >
              Send OTP
            </button>
          </div>
          {errors.phone && (
            <p className="text-sm text-red-500">{errors.phone.message}</p>
          )}
        </div>

        {/* OTP Input */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
            Enter OTP
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              {...register("otp", { required: "OTP is required" })}
              placeholder="123456"
              maxLength={6}
              className="flex-1 p-2.5 rounded-lg border bg-gray-50 dark:bg-gray-700 dark:text-white tracking-widest text-center"
            />
            <button
              type="button"
              onClick={handleVerifyOtp}
              className="px-4 py-2 rounded-lg bg-green-600 text-white text-sm"
            >
              Verify
            </button>
          </div>
          {errors.otp && (
            <p className="text-sm text-red-500">{errors.otp.message}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
            Password
          </label>
          <input
            type="password"
            {...register("password", { required: "Password is required" })}
            placeholder="••••••••"
            className="w-full p-2.5 rounded-lg border bg-gray-50 dark:bg-gray-700 dark:text-white"
          />
          {errors.password && (
            <p className="text-sm text-red-500">{errors.password.message}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
            Confirm Password
          </label>
          <input
            type="password"
            {...register("confirmPassword", { required: "Confirm your password" })}
            placeholder="••••••••"
            className="w-full p-2.5 rounded-lg border bg-gray-50 dark:bg-gray-700 dark:text-white"
          />
          {errors.confirmPassword && (
            <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>
          )}
        </div>

        {/* Terms */}
        <div className="flex items-start">
          <input
            type="checkbox"
            {...register("terms", { required: "You must accept the terms" })}
            className="w-4 h-4 border rounded bg-gray-50 dark:bg-gray-700"
          />
          <label className="ml-2 text-sm text-gray-500 dark:text-gray-300">
            I accept the{" "}
            <a href="#" className="font-medium text-primary-600 hover:underline dark:text-primary-500">
              Terms and Conditions
            </a>
          </label>
        </div>
        {errors.terms && <p className="text-sm text-red-500">{errors.terms.message}</p>}

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-violet-600 rounded-lg text-sm px-5 py-2.5 text-white"
        >
          Create an account
        </button>
      </form>
    </div>
  </div>
</div>

    </>
  );
};

export default Register;