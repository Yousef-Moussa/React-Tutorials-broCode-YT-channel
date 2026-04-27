// importing only useState from the react library via destructuring
import React, {useState} from 'react'



function MyComponent(){

    const [name, setName] = useState("Guest"); 
    const [age,setAge] = useState(0);
    const [gender, setGender] = useState(false);


    const updateName = () => {
        setName("Spongebob");
    }
    const imcrementAge = () =>{
        setAge(age+1);
    }

    const gendering = () =>{
        setGender(!gender);
    }


    return (<div>
            <p>Name: {name}</p>
            <button  onClick={updateName}>Set name</button>

            <p>Age: {age}</p>
            <button  onClick={imcrementAge}>Set age</button>

            <p>Gender: {gender ? "Male": "Female"}</p>
            <button  onClick={gendering}>Toggle gender</button>
            </div>
    );
}

export default MyComponent