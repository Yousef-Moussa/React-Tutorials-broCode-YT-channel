// open the image.png to understand what useEffect can do
import React, {useState, useEffect} from 'react'
import { use } from 'react';

function Resizable(){

const [width, setWidth]  = useState(window.innerWidth);
const [height, setHeight] = useState(window.innerHeight);



useEffect(()=>{
    window.addEventListener("resize", handleResize)
    console.log("Event listener added");

    return ()=>{
        window.removeEventListener("resize",handleResize);
        console.log("event listener removed")
    }
},[])

useEffect(()=>{
    document.title = `Seize ${width} x ${height}`
},[width,height])

function handleResize(){
    setWidth(window.innerWidth)
    setHeight(window.innerHeight)
}
 
return( <>
    <p>Window Width {width} px</p>
    <p>Window Height {height} px</p>

</>)
}

export default Resizable