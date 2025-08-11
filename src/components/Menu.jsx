import { useState } from "react";
import MenuItem from "./MenuItem";
import "./Menu.css";

function Menu() {
    const [menu, setmenu] = useState([
        {name: "강창호 포카", price: 1000, image: "/images/1.jpg", soldout: false},
        {name: "김기려 포카", price: 2000, image: "/images/2.jpg", soldout: false},
        {name: "레밍 인형", price: 1500, image: "/images/3.jpg", soldout: false},
    ])

    return (
        <div className="menu-list">
            {menu.map(function(item){
                return <MenuItem
                    name = {item.name}
                    price = {item.price}
                    image = {item.image}
                    soldout = {item.soldout}/>
    })}
    </div>);
}

export default Menu