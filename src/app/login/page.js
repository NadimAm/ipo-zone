"use client"


import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "../lib/SupaBaseClient";
import Link from "next/link";
import Image from "next/image";




export default function loginPage() {
 const router = useRouter();
 const [email , setEmail] = useState("")
 const [password , setPassword] = useState("")
 const [loading , setLoading] = useState(false)
 const [errorMsg , setErrorMsg] = useState("")
 const [checking , setChecking] = useState(true)
  

 useEffect(()=>{
  const checkUser = async ()=>{
    const {data}= await supabase.auth.getSession();
    if(data.session){
      router.push("/")
    }
    setChecking(false)
  }
  checkUser();
 },[router])



 const handleLogin = async ()=>{
 setLoading(true)
  if ( !email.trim() || password.trim()){
          setErrorMsg(" Email and Password Cannot be empaty")
          return;
        }
 setErrorMsg("")
 const { data , error} = await supabase.auth.signInWithPassword({
    email ,password
 });
 setLoading(false);
 if (error) setErrorMsg(error.message)
    else router.push("/")
    setEmail("");
    setPassword("");
 }

 const handleGoogleLogin = async ()=>{
    const {error}= await supabase.auth.signInWithOAuth({provider:"google",
        options:{ redirectTo:`${window.location.origin}/`,},
    });
    if (error) setErrorMsg(error.message)
 }


  return ( 
  <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
        <h1 className=" text-5xl text-blue-500 font-bold italic text-center mb-4"> IPO Pro</h1>
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-500">Login </h1>

        {errorMsg && (
          <p className="text-red-500 text-center mb-4">{errorMsg}</p>
        )}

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
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-blue-500 hover:bg-blue-700 text-white py-2 rounded-lg mb-2"
        > 
          {loading ? "Loading..." : "Login"}
        </button>

           <button
          onClick={handleGoogleLogin}
          className="w-full bg-white text-grey-300 py-2 rounded-lg border border-gray-300"
        >
          <div className="flex justify-center gap-4 items-center cursor-pointer"> 
        <div>
          <Image src="/image.png"
            alt="google"
            width={30}
            height={30}
            /></div>
            <div className="font-semibold">Continue with Google</div>
          </div> 
        </button>
        {/* <Link >Forgot Password</Link> */}

      

        <hr className="my-4 " />
        <div className="flex justify-center items-center">
          <button className="w-50 bg-green-500
           hover:bg-green-700 text-white py-2 rounded-md mb-4">
           
        <Link href={"/signup"}>Create New Account</Link>
         </button>
         </div>
     
      </div>
    </div>
  );
}
