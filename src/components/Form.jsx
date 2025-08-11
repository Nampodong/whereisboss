import { useState } from "react";

function Form(){
    const [text, setText] = useState("값을 입력하세요...")

    const setValue = function (event){
        setText(event.target.value)
    }

    return <form>
        <p style={{color:'#fff', fontSize: '18px'}}>{text}</p>
        <input onChange={setValue}/>
    </form>
}

export default Form 