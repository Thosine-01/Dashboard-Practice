'use client';
import React from 'react'
import {useForm} from 'react-hook-form';
import Link from 'next/link';
import { useRouter } from 'next/navigation'


const Login = () => {

  const router = useRouter();

  const {register, handleSubmit, formState: { errors }} = useForm()

    const onSubmit = (data) => {
      console.log(data)
      router.push('/');
  };

  return (
    <div className="min-h-screen bg-[#0a0f2c] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold text-center text-blue-600">Login</h2>
        <p className="text-sm text-center text-gray-600 mt-1 mb-6">Sign in to your account</p>

        <form  className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
          {/* Username */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              {...register("email", 
                {
                 required: "Email is required",
                 validate: (value) => {
                  if (!value.includes('@')){
                    return "Email must include @";
                  }
                  return true;
                 }
                })}
              id="email"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              {...register("password", 
                { 
                  required: 'Password is required', 
                  minLength: {
                    value: 8,
                    message: 'Password must have atleast 8 characters'
                  },
                })}
              id="password"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.password && <p className="text-sm text-red-500 mt-1">{errors.password.message}</p>}
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <a href="/forgot-password" className="text-sm text-blue-600 hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Submit */}
            <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-md transition"
            >
            Login
            </button>
        </form>

        {/* Register Link */}
        <p className="mt-6 text-sm text-center text-gray-600">
          Don’t have an account?{' '}
          <Link href="/" className="text-blue-600 hover:underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login
