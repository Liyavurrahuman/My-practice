// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App







//new my code


// function App() {
//   const name="LIYAURRAHMAN"
//   const age=20

//   return (
//     <div>
//       <h1>STUDENTS MANAGEMENT SYSTEM</h1>
//       <h2>WELCOME {name}</h2>
//       <p>Age: {age}</p>
//     </div>
//   );
// };

// export default App;

// code new my code



// import Navbar from './components/Navbar.jsx';

// function App() {
//   return (
//     <div>
//       <Navbar/>
//         <h1>dashbord</h1>
//         <p>Welcome to your dashboard</p>
      
//     </div>
//   );

// }


// export default App;


// import studentscard from './components/studentcard.jsx';

// function App() {
//   return(
//     <>
//       <studentcard 
//       name="John Doe" 
//       age={20}
//        course="Computer Science" />

//         <studentcard 
//       name="John Doe" 
//       age={20}
//        course="Computer Science" />
//     </>
//   );
// }

// export default App;


// izuu count down

// import {useState} from 'react';

// function App(){
//   const [count,setCount]=useState(0);

//  return(
//   <>
//   <h1>Count: {count}</h1>
//   <button onClick={()=>setCount(c=>c+1)}>Increment</button>
//   <button onClick={()=>setCount(c=>c-1)}>Decrement</button>
//   <button onClick={()=>setCount(0)}>Reset</button>
//   </>
//  );
// }

// export default App;


                     // button click event

// function App(){
//   function handleClick() {
//     alert('Button clicked!');
// }

// return(
//   <div>
//     <h1>Click the button</h1>
//     <button onClick={handleClick}>Click me</button>
//   </div>
// );
// }

// export default App;



// function App(){
//   function handlewelcome(){
//     alert('Welcome to the Student Management System!');
//   }
//   function handlethankyou(){
//     alert('Thank you for using the Student Management System!');
//   }


// return(
//   <>
//   <button onClick={handlewelcome}>Welcome</button>
//   <button onClick={handlethankyou}>Thank You</button>
//   </>
// );
// }

// export default App;




// import { useState } from 'react';

// function App() {
//   const [isloggedIn, setIsLoggedIn] = useState(false);

//   return(
//     <>
//     {isloggedIn ? (
      
//         <h1>Welcome to the Student Management System!</h1>
//     ) :
//     (
//       <h1>Please log in to access the Student Management System.</h1>
//     )
//         }
//         <button onClick={() => setIsLoggedIn(v=> !v)}>
//           {isloggedIn ? 'Log Out' : 'Log In'}</button>
//     </>
//   );
// }
  

// export default App;





// list rendering

// function App(){
//   const students=[
//     { name: "John Doe", age: 20, course: "Computer Science" },
//     { name: "Jane Smith", age: 22, course: "Mathematics" },
//     { name: "Bob Johnson", age: 21, course: "Physics" }
//   ];
//   return(
//     <>
//     <h1>Student List</h1>
//     {students.map(student => (
//       <p key={student.name}>
//         {student.name}, {student.age}, {student.course}
//       </p>
//     ))}
//     </>
//   );
// }


// export default App;




//controlled component

// import { useState } from 'react';

// function App() {
//   const [name, setName] = useState('');

//   function handlesubmit(event){
//     event.preventDefault();
//     alert(`Submitted name: ${name}`);
//   }
//   return (
//    <>
//     <h1>Add student name</h1>
//     <form onSubmit={handlesubmit}>
//       <label>student name</label>
//       <input
//         type="text"
//         value={name}
//         onChange={(event) => setName(event.target.value)}
//         placeholder="Enter student name"
//       />
//       <button type="submit">Submit</button>
//     </form>
//    </>
//   );
// }

// export default App;














  //final project



import { Routes, Route, Link,useNavigate } from 'react-router-dom';
import Students from './pages/students.jsx';
import Login from './pages/login.jsx';


const API_URL = import.meta.env.VITE_API_URL;



function Home() {
  return (
    <div>
      <h1>HOME PAGE</h1>
      <p>Welcome to the Student Management System!</p>
    </div>
  );
}

function About() {
  return (
    <div>
      <h1>ABOUT PAGE</h1>
      <p>This is a simple student management system built with React.</p>
    </div>
  );
}

function Contact() {
  return (
    <div>
      <h1>CONTACT PAGE</h1>
      <p>If you have any questions or feedback, please contact us.</p>
    </div>
  );
}

function Logout() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    alert("You have been logged out.");
    navigate("/login");
  }

  return (
    <div>
      <h1>LOGOUT PAGE</h1>
      <p>You have been logged out.</p>
      <button onClick={handleLogout}>Log In Again</button>
    </div>
  );
}

function App() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link> {' | '}
        <Link to="/about">About</Link> {' | '}
        <Link to="/contact">Contact</Link> {' | '}
        <Link to="/login">Login</Link>{'  '} {'  '}
        <Link to="/logout">Logout</Link>
      </nav>

      <p>Backend API: {API_URL}</p>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<Logout />} />
      </Routes>
    </>
  );
}

export default App;









// mini project


// import Students from './pages/students.jsx';
// import students from './pages/students.jsx';

// const API_URL=import.meta.env.VITE_API_URL;

// function App(){
//   return(
//     <Students/>
//   );
// }

// export default App;





