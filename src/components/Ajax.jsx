const { useState, useEffect } = require("react")

function Ajax(){
    const [ text, setText ] = useState()

    useEffect(function(){
        fetch("/data.txt")
        .then(function(response){
            return response.text()
        })
        .then(function(data){
            setText(data)
        })
    },[])

        return <p>{ text }</p>
}

export default Ajax