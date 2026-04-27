import React, {useState} from 'react'


function MyComponent() {

const [foods, setFood] = useState(["Apple","Orange","Banana"]);


function handleFoodInput(){

  const newFood = document.getElementById("myFood").value;
  document.getElementById("myFood").value = "";
// less automated way
  //   setFood([...foods, newFood]);
// more automated way
  setFood(f=>([...f,newFood]))
}

function handleRemoveFood(index){
    setFood(foods.filter((_,i)=> i !== index)); // underscore means disregard the parameter
}



  return (
    <>
  <h1>Food</h1>
  <ul>
    {foods.map((food,index) => 
    <li onClick={()=>handleRemoveFood(index)} key={index}>{food}</li>)}
  </ul>
  <input type="text" id="myFood" placeholder='Enter your food name'></input>
  <button onClick={handleFoodInput}>add</button>
    </>
  )
}

export default MyComponent
