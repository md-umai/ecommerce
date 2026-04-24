import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({children}) => {
    const [cart, setCart] = useState([])


    //Add Product
    const AddtoCart = (product) => {
        setCart((prev) => {
            const exist = prev.find((item) => item.id === product.id)
            if(exist){
                return prev.map((item)=> item.id === product.id ? {...item, qty: item.qty + 1} : item )
            }
            return [...prev, {...product, qty: 1}]
        })
    }

    //Remove Product
    const Remove = (id) => {
        setCart((prev) => prev.filter((item) => item.id !== id))
    }

    //Update Quantity
    const Update = (id, qty) => {
        setCart((prev) =>
            prev.map((item) => (item.id === id ? {...item, qty} : item))
        )
    }

    //Total
    const Total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

    return(
        <CartContext.Provider value={{cart, setCart, AddtoCart, Remove, Update, Total}}>
            {children}
        </CartContext.Provider>
    )
}


export const useCart = () => useContext(CartContext)