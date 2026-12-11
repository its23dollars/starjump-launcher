import { useRef, useState, useEffect } from 'react';
import Draggable from 'react-draggable';


export default function Card({title, subtitle, exeuction_command, link, logo, id_num}){
    
    const nodeRef = useRef(null)

    const raw = localStorage.getItem(title)
    const [position] = useState(raw ? JSON.parse(raw) : {x: 0, y: 0})
    
    const [cursor, setCursor] = useState("pointer")

    function handleStop(event, data){
        localStorage.setItem(title, JSON.stringify({x:data.x, y:data.y}))
        setCursor("pointer")
    }

    function handleOnStart(event){

        if(event.altKey){
            setCursor("move")
            return true
        }
        else{
            return false
        }
    }
    

    return(
        <Draggable onStart={handleOnStart} className="card" onStop={handleStop} nodeRef={nodeRef} bounds='parent' defaultPosition={position} >
            <div ref={nodeRef} className='card'style={{cursor: cursor}} >
                <h1>{title}</h1>
                <p>{subtitle}</p>
            </div>
        </Draggable>
    )
}