import { WEBURL } from '#/config'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/login')({
  component: Login,
})

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const [alertt, setAlert] = useState('')

  const loginUser = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const response = await fetch(WEBURL + '/api/login', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const { status, message }: any = await response.json()

      if (response.ok) {
        if (status === 'success') {
          setAlert('Login Successful')
        } else {
          setAlert('Status: ' + message)
        }
      } else {
        setAlert('Status: ' + message)
      }
    } catch (error) {
      setAlert('Unable to connect to server')
    }
  }

  const handleOnChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <main>
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md text-black">
          {alertt && (
            <div className="mb-4 text-center text-sm">
              {alertt}
            </div>
          )}

          <h1 className="text-2xl font-bold text-center mb-6">
            Login
          </h1>

          <form
            className="space-y-4 text-black"
            onSubmit={loginUser}
          >
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium mb-1"
              >
                Email
              </label>

              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleOnChange}
                placeholder="Enter your email"
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium mb-1"
              >
                Password
              </label>

              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleOnChange}
                placeholder="Enter your password"
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Login
            </button>
          </form>

          <p className="text-center text-sm mt-4">
            Don't have an account?{' '}
            <Link
              to="/create"
              className="text-blue-600 hover:underline"
            >
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}