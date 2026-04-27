// open the image.png to understand what useEffect can do
import React, {useState, useEffect} from 'react'

function MyComponent(){

const [count,setCount] = useState(0);
const [color,setColor] = useState("green")


useEffect(()=>{
 document.title = `Color: ${color} : count: ${count}`;
},[color,count]) // try removing count and the title won't change on click

 
function add(){
    setCount(c=>c+1)
}
function subtract(){
    setCount(c=>c-1)
}

function coloring(){
    setColor(c => c === "green" ? "red" : "green")
}


    return (<>
        <p>Count: {count} </p>
        <p style={{color: color}} >Color: {color}</p>
        <button onClick={add}>add</button>
        <button onClick={subtract}>subtract</button>
        <button color={color} onClick={coloring} > Toggle color</button>
    </>)
}

export default MyComponent


