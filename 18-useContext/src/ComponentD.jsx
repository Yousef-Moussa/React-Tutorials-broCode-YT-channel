import React, {useContext} from 'react'
import { UserContext } from "./ComponentA"

// instead of using props to go
//  all the way from component A,b,c to D we just use user context 


function ComponentD(props){

const user = useContext(UserContext);

return(<>
    <div className="box">
        <h1>Component D</h1>
        <h2> Bye {props.user} </h2>
        <h2> Bye {user} </h2>
    </div>
    </>)
}

export default ComponentD