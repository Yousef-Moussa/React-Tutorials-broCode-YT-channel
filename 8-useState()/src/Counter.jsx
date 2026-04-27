import React, {useState} from 'react'

function Counter(){



const [count, setCount] = useState(0);

const incrementing = () => {
    setCount(count +1)
}

const decrementing = () => {
    setCount(count -1)
}

const reseting = () => {
    setCount(0)    
}



return (<div className='myDiv'>
    <h1>Counter: {count}</h1>
    <button className='myButton' onClick={incrementing}>increment</button>
    <button className='myButton' onClick={reseting}>reset</button>
    <button className='myButton' onClick={decrementing}>decrementing</button>
</div>)
}

export default Counter;