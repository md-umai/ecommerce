import { useCart } from "./CartContext";

const Cart = () => {
    const { cart, Update, Remove, Total } = useCart()
    return (
        <>
            {
                cart.length === 0 ? (
                    <div role="alert" className="alert alert-error">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>No item in Cart! </span>
                    </div>
                ) : (
                    <>
                        {/* <h1>Item Found</h1> */}
                        <div className="overflow-x-auto">
                            <table className="table">
                                {/* head */}
                                <thead>
                                    <tr>
                                        {/* <th></th> */}
                                        <th>Product</th>
                                        <th>Price</th>
                                        <th>Qty</th>
                                        <th>Subtotal</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cart.map((item) => (
                                        <tr key={item.id} className="bg-base-200">
                                            {/* <th>{item.id}</th> */}
                                            <td>{item.title}</td>
                                            <td>{item.price}</td>

                                            <td style={{ width: '100px' }}>
                                                <input
                                                    className="form-control text-center"
                                                    min='1'
                                                    type='number'
                                                    value={item.qty}
                                                    onChange={(e) => Update(item.id, Number(e.target.value))}
                                                />
                                            </td>
                                            <td>{item.price * item.qty}</td>
                                            <td>
                                                <button onClick={() => Remove(item.id)} className="btn btn-outline-danger btn-sm">Remove</button>
                                            </td>
                                        </tr>
                                    ))}
                                    {/* row 1 */}

                                    {/* row 2 */}

                                    {/* row 3 */}

                                </tbody>
                            </table>
                            <div className="text-end">Total: ${Total.toFixed(2)}</div>
                        </div>
                    </>
                )
            }
        </>

    )
}

export default Cart