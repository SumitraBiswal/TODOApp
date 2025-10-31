import { useEffect, useState } from 'react';
import '../style/addtask.css';
import { Link, useNavigate } from 'react-router-dom';

export default function SignUp(){

    const [userData,setUserData]=useState()
    const navigate=useNavigate();

    useEffect(()=>{
      if(localStorage.getItem('login')){
        navigate('/')
      }else{
              alert("sorry,try after sometime")
             }
    })


    const handleSignUp=async()=>{
        console.log(userData);
        
        let result=await fetch(`http://localhost:3200/signup`,{
               method:'POST',
            body:JSON.stringify(userData),
            headers:{
                'Content-Type':'Application/Json'
            }
         })
         result= await result.json()
             if(result){
               console.log(result);
               document.cookie="token="+result.token;
               localStorage.setItem('login',userData.email)
               navigate('/')
             }
            
         
        
    }
   
    return(
       
  <div className="container">
        <h1>Sign Up</h1>
        
             <label htmlFor="">Name</label>
             <input onChange={(event)=>setUserData({...userData,name:event.target.value})} 
             type="text" name="name" placeholder="Enter User Name" id=""/>

              <label htmlFor="">Email</label>
             <input onChange={(event)=>setUserData({...userData,email:event.target.value})} 
             type="text" name="name" placeholder="Enter user email" id=""/>

              <label htmlFor="">Password</label>
             <input onChange={(event)=>setUserData({...userData,password:event.target.value})} 
             type="password" name="password" placeholder="Enter User password" id=""/>

             <button onClick={handleSignUp} className="submit">Sign Up</button>
             <Link className='link' to="/login">Login</Link>
    </div>
    )
  
}