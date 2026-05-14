'use client'

import {
  ArrowLeft,
  Eye,
  EyeOff,
  Leaf,
  Loader2,
  LockIcon,
  LogIn,
  Mail,
  User,
} from 'lucide-react'
import React, { useState } from 'react'
import { motion } from 'motion/react'
import { FcGoogle } from 'react-icons/fc'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'

type propType = {
  setStep: (s: number) => void
}

const RegisterForm = ({ setStep }: propType) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const router = useRouter()

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await axios.post('/api/auth/register', {
        name,
        email,
        password,
      })

      router.push('/login')
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  const formValidation =
    name.trim() !== '' &&
    email.trim() !== '' &&
    password.trim() !== ''

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-emerald-100 px-4 py-10 relative overflow-hidden">
      
      {/* Background Blur */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-green-300/30 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-emerald-400/20 blur-3xl rounded-full"></div>

      {/* Back Button */}
      <button
        onClick={() => setStep(1)}
        className="absolute top-6 left-6 flex items-center gap-2 text-gray-600 hover:text-green-600 transition-all"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="font-medium">Back</span>
      </button>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-white/80 backdrop-blur-xl border border-white/40 shadow-2xl rounded-3xl p-8"
      >
        {/* Logo */}
        <div className="flex items-center justify-center mb-4">
          <div className="bg-green-100 p-4 rounded-2xl shadow-md">
            <Leaf className="w-8 h-8 text-green-600" />
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-gray-800">
            Create Account
          </h1>
          <p className="text-gray-500 mt-2">
            Join <span className="text-green-600 font-semibold">Snapcart</span>{' '}
            and start your journey
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleRegister} className="space-y-5">
          
          {/* Name */}
          <div className="relative group">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-green-600 transition" />
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3.5 pl-12 pr-4 outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
            />
          </div>

          {/* Email */}
          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-green-600 transition" />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3.5 pl-12 pr-4 outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
            />
          </div>

          {/* Password */}
          <div className="relative group">
            <LockIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-green-600 transition" />

            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3.5 pl-12 pr-12 outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
            />

            {showPassword ? (
              <EyeOff
                onClick={() => setShowPassword(false)}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 hover:text-green-600 cursor-pointer transition"
              />
            ) : (
              <Eye
                onClick={() => setShowPassword(true)}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 hover:text-green-600 cursor-pointer transition"
              />
            )}
          </div>

          {/* Register Button */}
          <button
            disabled={!formValidation || loading}
            className={`w-full py-3.5 rounded-2xl font-semibold text-white shadow-lg transition-all duration-300 flex items-center justify-center gap-2 ${
              formValidation
                ? 'bg-green-600 hover:bg-green-700 hover:scale-[1.02]'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Creating...
              </>
            ) : (
              'Create Account'
            )}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 py-2">
            <span className="flex-1 h-px bg-gray-200"></span>
            <span className="text-sm text-gray-400">OR</span>
            <span className="flex-1 h-px bg-gray-200"></span>
          </div>

          {/* Google Login */}
          <button
            type="button"
            onClick={() => signIn('google', { callbackUrl: '/' })}
            className="w-full border border-gray-200 bg-white hover:bg-gray-50 rounded-2xl py-3.5 font-semibold shadow-sm transition-all duration-300 flex items-center justify-center gap-3 hover:scale-[1.02]"
          >
            <FcGoogle size={24} />
            Continue with Google
          </button>
        </form>

        {/* Footer */}
        <p
          onClick={() => router.push('/login')}
          className="mt-8 text-center text-sm text-gray-500 flex items-center justify-center gap-1 cursor-pointer"
        >
          Already have an account?
          <span className="text-green-600 font-semibold flex items-center gap-1 hover:underline">
            <LogIn className="w-4 h-4" />
            Sign In
          </span>
        </p>
      </motion.div>
    </div>
  )
}

export default RegisterForm