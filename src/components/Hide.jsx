import "./Hide.css"
import { useState } from "react"

function Hide(props){
    const [ show, setShow ] = useState(false)

    const toggleShow = function(){
        setShow(!show)
    }

    return <div className="hide">
        { show ? <p>{props.content}</p> : null}
        <button onClick={toggleShow}>
            { show ? '숨김' : '보이기'}  
        </button>
    </div>
    
}

export default Hide