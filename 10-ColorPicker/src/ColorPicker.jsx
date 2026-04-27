import React, {useState} from 'react'


function ColorPicker(){

const [color, setColor] = useState("#FFFFFF");

function colorHandler (event){
    setColor(event.target.value)
}

    return(<>
    <div className='container'>
    
    <div className='color-display' style={{backgroundColor: color}} >
        <p>Selected color: {color}</p>
    </div>
    <p>Color Choice: </p>
    <input type='color' value={color} onChange={colorHandler}></input>
    </div>
    </>)
}

export default ColorPicker