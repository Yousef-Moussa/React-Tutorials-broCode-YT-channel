import React, {useState} from 'react'

function MyComponent(){



const [count, setCount] = useState(0);

function increment(){
    setCount(c=>c+1);
    setCount(c=>c+1); // we do this
    setCount(c=>c+1);
}
function decrement(){
    setCount(count -1); // instead of this
    setCount(count -1); // this doesn't work because of react way of updating
    setCount(count -1);
}
function reset(){
    setCount(0);
}


    return(<>
        <h1>Count: {count}</h1>
        <button onClick={increment} >increment</button>
        <button onClick={decrement}>decrement</button>
        <button onClick={reset} >reset</button>
    </>)
}

export default MyComponent