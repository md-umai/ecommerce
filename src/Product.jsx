import React from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import { useState } from 'react'
import Loader from './Loader'
import {useCart} from './CartContext'

function Product() {

  

  const [products, setProducts] = useState([]);
  const [load, setLoad] = useState(false);

  const fetchData = async () => {
    setLoad(true);
    const response = await axios('https://fakestoreapi.com/products')
    console.log(response.data)
    setProducts(response.data)
    setLoad(false);
  }

  useEffect(() => {
    fetchData()
  }, [])

   if (load) return <Loader className={'p-30'} />

  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4'>
      {products.map((item) => {
        return (
          
         <ProductCard key={item.id} details={item}/>

        )
      })}
    </div>
  )
}

const ProductCard = ({details}) => {
  
  const {AddtoCart} = useCart()
  return(
      <div className="card bg-base-100 w-90 shadow-sm rounded-lg h-100">
            <figure>
              <img
              className=' aspect-square object-contain rounded-lg p-4'
                src={details?.image}
                alt="Shoes" />
            </figure>
            <div className="card-body">
              <h2 className="card-title line-clamp-0.5">
                {details?.title}
                <div className="badge badge-secondary flex item-center">⭐{details?.rating.rate}</div>
              </h2>
              <p className='line-clamp-3'>{details?.description}</p>
              <div className="card-actions justify-end mt-6">
                <div className="badge badge-outline bg-blue-200">&#8377;{details?.price}</div>
                <button onClick={()=>AddtoCart(details)} className="badge badge-outline">Add to Cart</button>
              </div>
            </div>
          </div>
  )
   
}

export default Product