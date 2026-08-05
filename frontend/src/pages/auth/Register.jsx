import React from "react";
import {useForm} from 'react-hook-form';
import {Link} from 'react-router-dom';

function Register() {
  const {register,handleSubmit,reset,formState:{errors}}=useForm();
  const onSubmit=(data)=>{
    console.log(data)
    reset()
  };
  
  return (
    <div className="relative flex justify-center items-center h-screen overflow-hidden">
      <div className="absolute inset-0 bg-[url('banner.jpg')] bg-center bg-no-repeat bg-cover z-0" />

      <div className="absolute inset-0 backdrop-blur-sm bg-black/10 z-10" />
      <div className="relative bg-gray-200 rounded-2xl w-110 mx-auto p-8 z-20 shadow-xl">
        <h1 className="text-3xl font-bold text-center">Register</h1>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-4 my-4"
        >
          <div className="relative">
            <input
              type="text"
              placeholder=" "
              id="fname"
              name="fname"
              {...register("fname", { required: "name is required" })}
              className="peer w-full bg-transparent p-3 rounded-2xl border-2"
            />
            {errors.fname && (
              <p className="text-red-500">{errors.fname.message}</p>
            )}
            <label
              htmlFor="fname"
              className="absolute left-3 top-2 text-gray-800
                transition-all duration-300
                peer-placeholder-shown:text-base
                peer-placeholder-shown:top-3
                peer-focus:-top-3 
                peer-focus:text-sm
                peer-focus:text-amber-500
                peer-not-placeholder-shown:-top-3
                 peer-not-placeholder-shown:text-sm
                peer-not-placeholder-shown:text-amber-500 
                bg-gray-200  px-1"
            >
              Full Name
            </label>
          </div>
          <div className="relative">
            <input
              type="email"
              placeholder=""
              id="email"
              name="email"
              {...register("email", { required: "email is required" })}
              className="peer w-full bg-transparent p-3 rounded-2xl border-2"
            />
            {errors.email && (
              <p className="text-red-500">{errors.email.message}</p>
            )}
            <label
              htmlFor="email"
              className="absolute left-3 top-2 text-gray-800
                transition-all duration-300
                peer-placeholder-shown:text-base
                peer-focus:-top-3 
                peer-focus:text-sm
                peer-focus:text-amber-500
                peer-not-placeholder-shown:-top-3
                 peer-not-placeholder-shown:text-sm
                peer-not-placeholder-shown:text-amber-500 
                bg-gray-200  px-1"
            >
              Email
            </label>
          </div>
          <div className="relative">
            <input
              type="tel"
              placeholder=""
              id="contact"
              name="contact"
              {...register("contact", {
                required: "contact is required",
                pattern: {
                  value: /^[9]\d{9}$/,
                  message: "invalid contact",
                },
              })}
              className="peer w-full bg-transparent p-3 rounded-2xl border-2"
            />
            {errors.contact && (
              <p className="text-red-500">{errors.contact.message}</p>
            )}
            <label
              htmlFor="contact"
              className="absolute left-3 top-2 text-gray-800
                transition-all duration-300
                peer-placeholder-shown:text-base
                peer-focus:-top-3 
                peer-focus:text-sm
                peer-focus:text-amber-500
                peer-not-placeholder-shown:-top-3
                 peer-not-placeholder-shown:text-sm
                peer-not-placeholder-shown:text-amber-500 
                bg-gray-200  px-1"
            >
              Contact
            </label>
          </div>
          <div className="relative">
            <input
              type="password"
              placeholder=""
              id="password"
              name="password"
              {...register("password", {
                required: "password is required",
                minLength: { value: 6, message: "atleast 6 letters" },
              })}
              className="peer w-full bg-transparent p-3 rounded-2xl border-2"
            />
            {errors.password && (
              <p className="text-red-500">{errors.password.message}</p>
            )}

            <label
              htmlFor="password"
              className="absolute left-3 top-2 text-gray-800
                transition-all duration-300
                peer-placeholder-shown:text-base
                peer-focus:-top-3 
                peer-focus:text-sm
                peer-focus:text-amber-500
                peer-not-placeholder-shown:-top-3
                 peer-not-placeholder-shown:text-sm
                peer-not-placeholder-shown:text-amber-500 
                bg-gray-200  px-1"
            >
              Password
            </label>
          </div>
          <button type="submit" className="bg-blue-500 p-3 rounded-2xl">
            Register
          </button>
        </form>
        <div className="text-center">
          Already have an Account ?.
          <Link to="/login" className="text-blue-800 underline">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
