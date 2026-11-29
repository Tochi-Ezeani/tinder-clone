import { useState } from "react"

export default function AuthPage() {
  const [] = useState<boolean>(false);
  
  return (
    <section className="min-h-screen flex justify-center items-center bg-linear-to-br from-pink-100 to-red-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-md w-full space-y-8 p-8">
        <div className="text-center">
          <h1 className="font-bold text-4xl text-gray-900 dark:text-white mb-2">
            Breeder
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Sign in to your account
          </p>
        </div>
      </div>
    </section>
  )
}