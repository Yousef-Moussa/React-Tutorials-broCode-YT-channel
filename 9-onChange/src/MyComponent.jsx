// onChange is used to trigger a function 
// everytime an input is changed withing a thing like <input>

import React, {useState} from 'react'
function MyComponent(){

const [name,setName] = useState();
const [quantity, setQuantity] = useState(1);
const [payment, setPayment] = useState("");
const [delivery, setDelivery] = useState();

const handleChange = (event)=>{
    setName(event.target.value)
}

const quantityHandeler = (event)=>{
    setQuantity(event.target.value)
}

const paymentHandler = (event) =>{
    setPayment(event.target.value)
}

const deliveryMode = (event)=>{
    setDelivery(event.target.value)
}

    return(<>
    <p>Name: {name}</p>
    <input value={name} placeholder="enter your name"onChange={handleChange}></input><br/>
    <p>quantity: {quantity}</p>
    <input value={quantity} onChange={quantityHandeler} type="number"></input>
    
    <p>Payment type: {payment}</p>
    <select onChange={paymentHandler}>
    <option Value="">Select an option</option>
    <option value="Visa">Visa</option>
    <option value="Mastercard">Mastercard</option>
    <option value="Debit">Debit</option>
    </select>
    
    <p>DeliverMode: {delivery}</p>
    <label>Pickup: <input type='radio' value ="Pickup" 
                onChange={deliveryMode} 
                checked={delivery ==="Pickup"}></input></label><br/>
    
    <label>Delivery: <input type='radio' 
                    Value="Delivery" 
                    onChange={deliveryMode} 
                    checked={delivery==="Delivery"}>
                        </input></label>
    
    </>);
}

export default MyComponent