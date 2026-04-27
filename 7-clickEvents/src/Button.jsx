
function Button(){

let count = 0;

const handleClick2 = (name,e) => {
    
    if(count <= 3){
    console.log(`${name} dog`)
    count++

    }
    else if(count > 3 && count <5){
        console.log("STOP CLICKING");
        count++
    }
    else if(count >= 5){
        console.log(e);
        e.target.textContent = "bruh";
        
    }

};

// onDoubleClick or onClick
    return (
    <>
    <button className="myButton" onDoubleClick={(e)=>handleClick2("Big",e)}>Don't click ^///^</button>
    </>
    
)
}

export default Button