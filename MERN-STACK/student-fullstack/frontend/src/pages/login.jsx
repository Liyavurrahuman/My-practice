// import {useState} from 'react';
// import apiRequest from '../service/api';

// function Login(){
//     const [email,setEmail]=useState("");
//     const [password,setPassword]=useState("");


// async function handlelogin(event){
//     event.preventDefault();

//     try{
//         const response=await apiRequest("/auth/login",{
//             method:"POST",
//             headers:{
//                 "Content-Type":"application/json"
//             },
//             body:JSON.stringify({
//                 email:email,
//                 password:password
//             })
//         }
//     );
//         alert(data.message);
//         console.log(response.data);
//     }
//     catch(error){
//         console.error("Login failed",error);
//         alert("Login failed");
//     }
// }





// // function handlelogin(event){
// //     event.preventDefault();


// //     console.log("Email:",email);
// //     console.log("Password:",password);

// //    }

//  return(
//     <div>
//         <h1>Student Login</h1>
//         <form onSubmit={handlelogin}>
//             <label>Email:</label>
//             <input type="email"
//             placeholder=" Enter Email" 
//             value={email} 
//             onChange={(e)=>setEmail(e.target.value)} 
//             required/>
//             <br/>
//             <label>Password:</label>
//             <input type="password" 
//             placeholder=" Enter Password" 
//             value={password} 
//             onChange={(e)=>setPassword(e.target.value)} 
//             required/>
//             <br/>
//             <br/>
//             <button type="submit">Login</button>
//         </form>
//     </div>
//  );  


// }

// export default Login;





          // AI CODE 
               

import { useState } from 'react';
import apiRequest from '../service/api';

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handlelogin(event) {

        event.preventDefault();

        try {

            const data = await apiRequest("/auth/login", {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email: email,
                    password: password
                })
            });

            alert(data.message);

            console.log(data);

            localStorage.setItem("user_id", data.user.user_id);
            localStorage.setItem("token", data.token);

            if (data.message === "Login successful") {
                console.log("User ID:", data.user.user_id);
                console.log("Email:", data.user.email);
            }

        } catch (error) {

            console.error("Login failed:", error);

            alert(error.message || "Login failed");

        }
    }

    return (
        <div>

            <h1>Student Login</h1>

            <form onSubmit={handlelogin}>

                <label>Email:</label>

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <br />

                <label>Password:</label>

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <br />
                <br />

                <button type="submit">
                    Login
                </button>

            </form>

        </div>
    );
}

export default Login;          