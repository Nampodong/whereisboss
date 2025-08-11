import "./MenuItem.css"

function MenuItem({ name, price, image, soldout }){
    return <div className = {soldout ? 'MenuItem soldout' : 'MenuItem'}>
        <img src ={image} />
        <h5>{name}, {price}원</h5>
    </div>
}

export default MenuItem 