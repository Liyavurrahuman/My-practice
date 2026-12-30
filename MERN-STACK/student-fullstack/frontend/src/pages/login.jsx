import {useState} from 'react';

function Login(){
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");



function handlelogin(event){
    event.preventDefault();


    console.log("Email:",email);
    console.log("Password:",password);

   }

 return(
    <div>
        <h1>Student Login</h1>
        <form onSubmit={handlelogin}>
            <label>Email:</label>
            <input type="email"
            placeholder=" Enter Email" 
            value={email} 
            onChange={(e)=>setEmail(e.target.value)} 
            required/>
            <br/>
            <label>Password:</label>
            <input type="password" 
            placeholder=" Enter Password" 
            value={password} 
            onChange={(e)=>setPassword(e.target.value)} 
            required/>
            <br/>
            <br/>
            <button type="submit">Login</button>
        </form>
    </div>
 );  


}

export default Login;