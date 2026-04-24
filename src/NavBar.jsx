import React from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { CartProvider, useCart } from './CartContext';

function NavBar() {
    
    const {cart, Total} = useCart()
    const navigate = useNavigate();
    const GoTo = () => {
        navigate('/CartPage')
    }
    return (
        <div className="navbar bg-base-100 shadow-sm">

            {/* LEFT SIDE */}
            <div className="flex-1 flex gap-10">

                {/* Mobile menu button */}
                <div className="dropdown lg:hidden">
                    <label tabIndex={0} className="btn btn-ghost">
                        ☰
                    </label>
                    <ul className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">

                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About</Link></li>
                        <li><Link to="/product">Products</Link></li>
                        <li><Link to="/contact">Contact</Link></li>


                    </ul>
                </div>

                {/* Logo */}
                <Link to="/" className="btn btn-ghost text-3xl">🛒</Link>

                {/* Desktop menu */}
                <div className="hidden lg:flex gap-8 ml-5">

                    <NavLink className={({isActive})=>isActive ? 'text-[tomato]' : ''} to="/" >Home</NavLink>
                    <NavLink className={({isActive})=>isActive ? 'text-[tomato]' : ''} to="/about" >About</NavLink>
                    <NavLink className={({isActive})=>isActive ? 'text-[tomato]' : ''} to="/product" >Products</NavLink>
                    <NavLink className={({isActive})=>isActive ? 'text-[tomato]' : ''} to="/contact" >Contact</NavLink>


                </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="flex-none flex gap-6">

                {/* Cart */}
                <div className="dropdown dropdown-end ">
                    <div tabIndex={0} role="button" className="btn btn-ghost btn-circle ml-20">
                        <div className="indicator">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /> </svg>
                            <span className="badge badge-sm indicator-item">{cart.length}</span>
                        </div>
                    </div>
                    <div
                        tabIndex={0}
                        className="card card-compact dropdown-content bg-base-100 z-1 mt-3 w-52 shadow">
                        <div className="card-body">
                            <span className="text-lg font-bold">{cart.length}</span>
                            <span className="text-info">Subtotal: &#8377;{Total.toFixed(2)}</span>
                            <div className="card-actions">
                                <button onClick={GoTo} className="btn btn-primary btn-block">View cart</button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Avatar */}
                {/* <div className="dropdown dropdown-end">
                    <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                        <div className="w-10 rounded-full">
                            <img src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
                        </div>
                    </div>
                </div> */}

            </div>
        </div>
    )
}



export default NavBar