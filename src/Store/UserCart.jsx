import Navbar from "./Components/Navbar"
import {useCart} from '../Store/context/CartContext'

const UserCart=()=>{
    const {cartItems,addToCart,removeFromCart}= useCart()
    return(
        <>
            <Navbar/>
            <div className="Cart">
                <h2>Your Cart</h2>
            </div>

            {
                cartItems.map((item)=>{
                    return(
                        <div className="cart-section">
                            <div className="cart-image">
                                <img src={item.image} alt="" />
                            </div>
                            <div className="cart-details">
                                <h2>{item.product}</h2>
                                <h2>{item.price}</h2>
                                <h3>{item.brand}</h3>
                                <button>Buy Now</button>
                                <button onClick={()=>removeFromCart(item)}>Remove</button>
                            </div>
                        </div>
                    )
                })
            }
        </>
    )
}