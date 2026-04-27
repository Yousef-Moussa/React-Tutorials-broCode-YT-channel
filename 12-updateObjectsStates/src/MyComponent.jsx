import React, {useState} from 'react'


function MyComponent(){

const [car, setCar] = useState( {year: 2024, type: "Toyota", model: "Corola"})

function handleYearChange(event){
    // setCar({year:2021}); // this would remove type and model
    // instead we do 
    // setCar({year:2024 ,type:"Toyota", model:"Corola", year:2021})
    // but we do it in a shorter way of
    // setCar({...car, year:2021})
    // but a more safe way would be inside a previous state set function updater
    setCar(c=>({...c, year: event.target.value}))
}
function handleTypeChange(event){
    setCar(c=>({...c, type: event.target.value}))
}
function handleModelChange(event){
    setCar(c=>({...car,model: event.target.value}))
}

    return(
        <>
        
        <h1 >Car: {car.year} {car.type} {car.model}</h1>
        <input onChange={handleYearChange} type="number"></input><br/>
        <input onChange={handleTypeChange} type="text"></input><br/>
        <input onChange={handleModelChange} type='text'></input>
        </>
    )
}

export default MyComponent