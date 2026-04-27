import React, {useState, useEffect, useRef} from 'react'


function MyStopWatch(){

const [isRunning, setIsRunning] = useState(false);
const [elapsedTime, setElapsedTime] = useState(0);
const intervalIdRef = useRef(0);
const startTimeRef = useRef(0);

useEffect(()=>{

    if(isRunning){
        intervalIdRef.current = setInterval(()=>{
            setElapsedTime(Date.now() - startTimeRef.current);
        },10);

        return()=>{
            clearInterval(intervalIdRef.current)
        }

    }

},[isRunning])


function start(){
    setIsRunning(true);
    startTimeRef.current = Date.now() - elapsedTime;

}

function stop(){
    setIsRunning(false)
}

function reset(){
    setElapsedTime(0);
    setIsRunning(false)
}


function formatTime(){

    let hours = Math.floor(elapsedTime / (1000*60*60));
    let minutes = Math.floor(elapsedTime / (1000*60) % 60);
    let seconds = Math.floor(elapsedTime / (1000)%60);
    let milliseocnds = Math.floor(elapsedTime%1000) /10;

    hours = String(hours).padStart(2,"0");
    minutes = String(minutes).padStart(2,"0");
    seconds = String(seconds).padStart(2,"0");
    milliseocnds = String(milliseocnds).padStart(2,"0");

    return `${hours}:${minutes}:${seconds}:${milliseocnds}`;
}


    return(<>
    <div className='container'>
        <h1 className="title" >STOPWATCH</h1>
        <div className='timerContainer'>
        <p className="timer"  >{formatTime()}</p>
        </div>
        <div className='heyThere'>
        <button onClick={start} className="strtBtn" >Start</button>
        <button onClick={stop} className="stopBtn">Stop</button>
        <button onClick={reset} className="resetBtn">reset</button>
        </div>
    </div>
    </>)
}

export default MyStopWatch