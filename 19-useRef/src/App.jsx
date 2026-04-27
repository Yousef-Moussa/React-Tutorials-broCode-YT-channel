// use ref is more for animation updates, 
// unlike useState it doesn't need to re render
import React, {useRef} from 'react'

function App() {

const refInput1 = useRef(null);
const refInput2 = useRef(null);
const refInput3 = useRef(null);

function handleClick1(){
  refInput1.current.focus();
  refInput1.current.style.backgroundColor="yellow";
  refInput2.current.style.backgroundColor="";
  refInput3.current.style.backgroundColor="";
  console.log(refInput1);
}

function handleClick2(){
  refInput2.current.focus();
  refInput1.current.style.backgroundColor="";
  refInput2.current.style.backgroundColor="yellow";
  refInput3.current.style.backgroundColor="";
  console.log(refInput2);
}

function handleClick3(){
  refInput3.current.focus();
  refInput1.current.style.backgroundColor="";
  refInput2.current.style.backgroundColor="";
  refInput3.current.style.backgroundColor="Yellow";
  console.log(refInput3);
}

  return (
    <>
      <div>
      <button onClick={handleClick1} >Clickable</button>
      <p>value {refInput1.current}</p>
      <input ref={refInput1} ></input>
      </div><br/>

      <div>
      <button onClick={handleClick2} >Clickable</button>
      <p>value {refInput2.current}</p>
      <input ref={refInput2} ></input>
      </div><br/>

      <div>
      <button onClick={handleClick3} >Clickable</button>
      <p>value {refInput3.current}</p>
      <input ref={refInput3} ></input>
      </div><br/>
    </>
  )
}

export default App
