import {useState,useEffect} from 'react';
import apiRequest from '../service/api';

function students(){
    const [students, setStudents] = useState([
        // {id:1, name:'John', age:20},
        // {id:2, name:'Jane', age:21},
        // {id:3, name:'Bob', age:22},

        
    ]);


const [name,setName]=useState("");
const [age,setAge]=useState("");

// async function getStudents(){
//     try{
//         const data=await apiRequest('/students');
//         console.log(data);


//     }        

// catch(error){
//     console.error('Error fetching students:', error);
// }


// }



async function getStudents(){
    try{
        const data=await apiRequest('/students');
        const formatedStudents=data.map(student=>({
            id:student._id,
            name:student.name,
            age:student.age
        }));
        setStudents(formatedStudents);
        console.log(formatedStudents);
    }
    catch(error){
        console.log('Error fetching students:', error);
    }
}

useEffect(()=>{
    getStudents();
},[]);



function addstudents(event){
    event.preventDefault();

    const parseAge=Number(age);
     
    
    if(
        !name.trim() ||
        !Number.isInteger(parseAge) ||
        parseAge<16 ||
        parseAge>70
    )
    {
        
        return;
    }

    const newStudent={
        id:crypto.randomUUID(),
        name:name.trim(),
        age:parseAge
    };

    setStudents(previousStudents=>[
        ...previousStudents,newStudent]);

        setName("");
        setAge("");


        function deleteStudent(id){
            setStudents(previousStudents=>
                previousStudents.filter(student=>student.id!==id));
            }
    
 }
   

      return(
        <div>
            <h1>Students Management system</h1>

            <button onClick={getStudents}>Get Students</button>




            <form onSubmit={addstudents}>
                <input type="text" placeholder='Name' value={name} onChange={(e)=>setName(e.target.value)}/>
                <input type="number" placeholder='Age' value={age} onChange={(e)=>setAge(e.target.value)}/>
                <button type='submit'>Add Student</button>


                <h2>students List</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    {/* <tbody>
                        {students.map(student=>(
                            <tr key={student.id}>
                                <td>{student.name}</td>
                                <td>{student.age}</td>
                                <td>
                                    <button onClick={()=>deleteStudent(student.id)}>Delete</button>
                                </td>
                            </tr>
                        ))} 
                                
                    </tbody> */}

                    <tbody>
                        {students.length===0 ? (
                            <tr>
                                <td colSpan="3">No students found</td>
                            </tr>
                        ) : (
                            students.map(student=>(
                                <tr key={student.id}>
                                    <td>{student.name}</td>
                                    <td>{student.age}</td>
                                    <td>
                                        <button onClick={()=>deleteStudent(student.id)}>Delete</button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>





                </table>

                
            </form>
            </div>
      );
            
 
}


export default students;