import { WEBURL } from '#/config'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/create')({
  component: Create,
})

function Create() {
    const [formData, setFormData] =  useState({email:"", password:""})
    const [alertt, setAlert] = useState("")
    const createEntry = async (e: React.FormEvent) =>{
        e.preventDefault()
        const response = await fetch(WEBURL +"/api/create",{
            credentials: 'include',
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(formData),
            method:"POST"
        })
        const { status,message }:any = await response.json()
        console.log(status,message)
        if(response.ok){
            if(status==="success") setAlert("Account Created")
            else {
                setAlert("Status: "+(message))
            }
        }else{
             setAlert("Status: "+(message))
        }
    }
    const handleOnChange  = (e:any)=>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        })
    }



  return (
    <main className="">
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md text-black">
        {alertt}
        <form className="space-y-4 text-black" onSubmit={createEntry}>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium mb-1"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleOnChange}
              placeholder="Enter your email"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              value={formData.password}
              type="password"
              onChange={handleOnChange}
              placeholder="Enter your password"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Create
          </button>
        </form>

        <p className="text-center text-sm mt-4">
          Don't have an account?{' '}
          <Link
            to="/create"
            className="text-blue-600 hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
    </main>
  )
}
