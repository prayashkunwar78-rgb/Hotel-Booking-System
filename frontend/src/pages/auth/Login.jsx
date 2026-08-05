import React from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";

function Login() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const onSubmit = (data) => {
    console.log(data);
    reset();
  };

  return (
  
    <div className="relative flex justify-center items-center h-screen w-full overflow-hidden">
   
      <div className="absolute inset-0 bg-[url('banner.jpg')] bg-center bg-no-repeat bg-cover z-0" />

    
      <div className="absolute inset-0 backdrop-blur-sm bg-black/10 z-10" />

   
      <div className="relative bg-gray-200 rounded-2xl w-110 mx-auto p-8 z-20 shadow-xl ">
        <h1 className="text-3xl font-bold text-center">Sign In</h1>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-4 my-4"
        >
          <div className="relative">
            <input
              type="email"
              placeholder=" "
              id="email"
              {...register("email", { required: "email is required" })}
              className="peer w-full p-3 rounded-2xl border-2 focus:outline-none focus:border-amber-200"
            />
            {errors.email && (
              <p className="text-red-500 mt-1">{errors.email.message}</p>
            )}
            <label
              htmlFor="email"
              className="absolute left-3 top-3 text-gray-800
                transition-all duration-300
                peer-placeholder-shown:text-base
                peer-placeholder-shown:top-3
                peer-focus:-top-3 
                peer-focus:text-sm
                peer-focus:text-amber-500
                peer-not-placeholder-shown:-top-3
                peer-not-placeholder-shown:text-sm
                peer-not-placeholder-shown:text-amber-500 
                bg-gray-200 px-1"
            >
              Email
            </label>
          </div>

          <div className="relative">
            <input
              type="password"
              placeholder=" "
              id="password"
              {...register("password", {
                required: "password is required",
                minLength: { value: 6, message: "atleast 6 letters" },
              })}
              className="peer w-full p-3 rounded-2xl border-2 focus:outline-none focus:border-amber-200"
            />
            {errors.password && (
              <p className="text-red-500 mt-1">{errors.password.message}</p>
            )}

            <label
              htmlFor="password"
              className="absolute left-3 top-3 text-gray-800
                transition-all duration-300
                peer-placeholder-shown:text-base
                peer-placeholder-shown:top-3
                peer-focus:-top-3 
                peer-focus:text-sm
                peer-focus:text-amber-500
                peer-not-placeholder-shown:-top-3
                peer-not-placeholder-shown:text-sm
                peer-not-placeholder-shown:text-amber-500 
                bg-gray-200 px-1"
            >
              Password
            </label>
          </div>
          <button
            type="submit"
            className="bg-blue-500 text-white p-3 rounded-2xl font-semibold cursor-pointer hover:bg-blue-600 transition"
          >
            Login
          </button>
        </form>
        <div className="text-center">
          Don't have an Account ?.
          <Link to="/register" className="text-blue-800 underline">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
