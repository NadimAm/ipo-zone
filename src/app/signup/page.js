"use client"

import { useState } from "react";
import { supabase } from "../lib/SupaBaseClient";
import Link from "next/link";



export default function Page() {
  const [name, setName] = useState("")
  const [email , setEmail] = useState("")
  const [password , setPassword] = useState("")
  const [errorMsg , setErrorMsg] = useState("")
  const [loading , setLoading] = useState(false)

     const handleSignUp = async ()=>{
        setLoading(true);
        if (!name.trim() || !email.trim() || password.trim()){
          setErrorMsg("Name Email and Password Cannot be empaty")
          return;
        }

        setErrorMsg("")
        const { data , error} = await supabase.auth.signUp({email,password ,options:{data:{ full_name : name}}})
        setLoading(false)
        if(error) setErrorMsg(error.message)
            else alert("Signup successful! Check your email for confirmation.")
         setName("");
         setEmail("");
         setPassword("");
      }
  return (
   
    
    
    <div className="min-h-screen flex items-center justify-center bg-gray-100" >
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg ">
       <h1 className=" text-5xl text-blue-500 font-bold italic text-center mb-4"> IPO Pro</h1>
       <h1 className="text-2xl font-bold mb-6 text-center text-gray-500">Create New Account </h1>
        {errorMsg && (
          <p className="text-red-500 text-center mb-4">{errorMsg}</p>
        )}
        <input
          type="text"
          placeholder="Enter Youre Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full mb-4 p-2 border border-gray-400 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
        />
       <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 p-2 border border-gray-400 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 p-2 border rounded  border-gray-400  focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
        />

        <button
          onClick={handleSignUp}
          disabled={loading}
          className="w-full bg-blue-500 hover:bg-blue-700 text-white py-2 rounded-lg mb-2"
        > 
          {loading ? "Signing Up..." : "Sign Up"}
        </button>
        <Link className="text-blue-500" href={"/login"}>Already have an account?</Link>
      </div>
      </div>
   
  )
}
