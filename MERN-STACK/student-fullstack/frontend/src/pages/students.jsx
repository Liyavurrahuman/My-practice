import {useState} from 'react';

function students(){
    const [students, setStudents] = useState([
        {id:1, name:'John', age:20},
        {id:2, name:'Jane', age:21},
        {id:3, name:'Bob', age:22},
    ]);


const [name,setName]=useState("");
const [age,setAge]=useState("");

function addstudents(event){
    event.preventDefault();

    const parseAge=Number(age);
}
}