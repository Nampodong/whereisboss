import './Hello.css'
import { useState } from 'react'

function Hello(props){
    const [ count, setCount ] = useState(0)

    const click = function() {
        setCount(count + 1)
        alert(props.name +"을(를) 클릭했습니다.")
    }
    return <h1 className="hello" onClick={click}>{props.name}님 안녕하세요! ({count}번 클릭됨)</h1>
}

export default Hello