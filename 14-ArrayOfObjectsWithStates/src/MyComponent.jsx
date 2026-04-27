import React,{ useState } from 'react'

function MyComponent(){

const [cars, setCars] = useState([]);
const [carMake, setCarMake] = useState();
const [carModel, setCarModel] = useState();
const [carYear, setCarYear] = useState(new Date().getFullYear());

function handleCarInput(){
    const newCar = {year: carYear, make: carMake, model: carModel}

    setCars(car => [...car, newCar])

    setCarYear(new Date().getFullYear())
    setCarModel("");
    setCarMake("");
}
function handleRemoveCar(index){
    setCars(c=> c.filter((_,i)=> i!==index))    
}
function handleYearChange(event){
    setCarYear(event.target.value);
}
function handleModelChange(event){
    setCarModel(event.target.value)
}
function handleMakeChange(event){
    setCarMake(event.target.value)
}



    return(<>
    <div>
    <h1>List of Car objects</h1>
    <ul>
        {cars.map((car,index) => 
        <li onClick={()=> handleRemoveCar(index)} key={index}>
            {car.year} {car.make} {car.model}
            </li>)}
    </ul>
    <text>Year: </text>
    <input onChange={handleYearChange} value={carYear} type='number' 
           placeholder="enter car's year"></input><br/>
    <text>Make: </text>
    <input onChange={handleMakeChange} value={carMake} type='text' 
           placeholder='Enter car maker'></input><br/>
    <text>Model: </text>
    <input onChange={handleModelChange} value={carModel} type='text' 
            placeholder='Enter car model'></input><br/>
    <button onClick={handleCarInput} >Add Car</button>
    </div>
    </>)
}

export default MyComponent