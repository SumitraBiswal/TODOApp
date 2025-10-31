import { useEffect, useState } from 'react';
import '../style/addtask.css';
import { Link, useNavigate } from 'react-router-dom';

export default function Login(){
      const [userData,setUserData]=useState()
      const navigate=useNavigate();
      useEffect(()=>{
        if(localStorage.getItem('login')){
          navigate('/')
        }
      })

         const handlelogin=async()=>{
        console.log(userData);
        
        let result=await fetch(`http://localhost:3200/login`,{
               method:'POST',
            body:JSON.stringify(userData),
            headers:{
                'Content-Type':'Application/Json'
            }
         })
         result= await result.json()
             if(result.success){
              
               document.cookie="token="+result.token;
               localStorage.setItem('login',userData.email)
               window.dispatchEvent(new Event('fix-localStorage'))
               navigate('/')
             }else{
              alert("sorry,try after sometime")
             }
            
         
        
    }
   
    return(
       
  <div className="container">
        <h1>Login</h1>
        
              <label htmlFor="">Email</label>
             <input onChange={(event)=>setUserData({...userData,email:event.target.value})} 
             type="text" name="name" placeholder="Enter user email" id=""/>

              <label htmlFor="">Password</label>
             <input onChange={(event)=>setUserData({...userData,password:event.target.value})} 
             type="password" name="password" placeholder="Enter User password" id=""/>

             <button onClick={handlelogin} className="submit">Login</button>
             <Link className='link' to="/signup">Sign Up</Link>
            
    </div>
    )
  
}