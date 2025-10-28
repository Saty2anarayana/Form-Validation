import React, { useState} from 'react';
import ReactDom from 'react-dom/client';

import ('../node_modules/bootstrap/dist/css/bootstrap.min.css')


function App(){
const [email,updateEmail] =useState('')
const[pwd,updatePwd]=useState("")
const[error,setError]=useState({
  email:" ",
  pwd:" "
})
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function handleError(){

  
  if(email.trim()===""){
    setError((error)=>({...error,email :"Enter email address"}))
  }
  else if(!emailPattern.test(email)){
    setError((error)=>({...error,email :"Enter Valid email address"}))
  }
  else{
    setError((error)=>({...error,email:""}))
  }
//password validating

   if(pwd.trim()===""){
    setError((error)=>({...error,pwd :"Enter Your Password"}))
  }
  else if(pwd.trim().length<8){
    setError((error)=>({...error,pwd :"Password must be greated than 8 characters"}))
  }
  else{
    setError((error)=>({...error,pwd:""}))
  }
}

  return(
    <>
    <div className='container border w-25 mt-5 m-auto p-3'>
      <h2 text-primary text-center>Login Form</h2>

      <div className='mt-3'> 
        <label htmlFor="email">Email</label>
        <input type="text" className='form-control' value={email} onChange={(e)=>updateEmail(e.target.value)} />

        {error.email&&<span className='text-danger'>{error.email}</span>}
      </div>

    <div>
      <label htmlFor="pwd">Password</label>
      <input type="text" className='form-control' value={pwd} onChange={(e)=>updatePwd(e.target.value)} />
       {error.pwd&&<span className='text-danger'>{error.pwd}</span>}
      </div>
    <div>
      <button className='btn btn-primary mt-5 w-100' onClick={()=>{
        console.log("email :",email);
        console.log("password :",pwd)

        handleError()

      }}>Login</button>
    </div>


    </div>


    </>
  )
}

export default App



