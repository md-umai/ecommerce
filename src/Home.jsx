import React from 'react'
import {useNavigate} from 'react-router-dom'
function Home() {
  const navigate = useNavigate()
  const GotoProduct = () =>{
    navigate('/product')
  }
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Hero Section */}
      <div className="text-center py-12 px-4 bg-[skyblue] text-white">
        <h1 className="text-4xl md:text-5xl font-bold text-black">
          E-Commerce
        </h1>

        <h2 className="mt-4 text-xl md:text-2xl text-black">
          Your One-Stop Online Store
        </h2>

        <p className="mt-4 max-w-2xl mx-auto text-black">
          Discover amazing products at unbeatable prices. Shop from top brands
          with fast delivery and secure payments.
        </p>

        <button className="mt-6 px-6 py-3 bg-white text-blue-600 rounded-lg shadow hover:bg-gray-200 transition" onClick={GotoProduct}>
          Shop Now
        </button>
      </div>

      {/* Ads Section */}
      <div className="px-6 md:px-20 py-10">
        <h3 className="text-2xl font-semibold text-center mb-8">
          Special Offers 🔥
        </h3>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="bg-yellow-100 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h4 className="font-bold text-lg">50% OFF</h4>
            <p className="mt-2 text-gray-600">
              Get 50% discount on selected electronics.
            </p>
          </div>

          <div className="bg-green-100 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h4 className="font-bold text-lg">Free Shipping</h4>
            <p className="mt-2 text-gray-600">
              Enjoy free delivery on orders above ₹999.
            </p>
          </div>

          <div className="bg-blue-100 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h4 className="font-bold text-lg">New Arrivals</h4>
            <p className="mt-2 text-gray-600">
              Check out the latest fashion trends now.
            </p>
          </div>
        </div>
      </div>

      {/* Brands / Companies */}
      <div className="px-6 md:px-20 py-10 bg-white">
        <h3 className="text-2xl font-semibold text-center mb-8">
          Trusted Brands
        </h3>

        <div className="flex flex-wrap justify-center gap-10 text-gray-600 font-semibold text-lg">
          <span>Amazon</span>
          <span>Flipkart</span>
          <span>Nike</span>
          <span>Adidas</span>
          <span>Apple</span>
        </div>
      </div>

      {/* Description Section */}
      <div className="px-6 md:px-20 py-12 text-center">
        <h3 className="text-2xl font-semibold mb-4">
          Why Choose Us?
        </h3>

        <p className="max-w-3xl mx-auto text-gray-600">
          We provide high-quality products from trusted brands at the best prices.
          Our platform ensures secure payments, fast delivery, and excellent customer
          support. Shop with confidence and enjoy a seamless online shopping experience.
        </p>
      </div>

      {/* Customers */}
      <div className="px-6 md:px-20 py-10">
        <h3 className="text-2xl font-semibold text-center mb-8">
          Happy Customers
        </h3>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">

          <div className="bg-white p-6 rounded-xl shadow text-center hover:shadow-lg transition">
            <img
              src="https://randomuser.me/api/portraits/women/1.jpg"
              alt="user"
              className="w-20 h-20 rounded-full mx-auto"
            />
            <h4 className="mt-4 font-semibold">Sarah</h4>
            <p className="text-gray-500 text-sm mt-2">
              Great products and fast delivery!
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow text-center hover:shadow-lg transition">
            <img
              src="https://randomuser.me/api/portraits/men/2.jpg"
              alt="user"
              className="w-20 h-20 rounded-full mx-auto"
            />
            <h4 className="mt-4 font-semibold">John</h4>
            <p className="text-gray-500 text-sm mt-2">
              Amazing experience, highly recommended.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow text-center hover:shadow-lg transition">
            <img
              src="https://randomuser.me/api/portraits/women/3.jpg"
              alt="user"
              className="w-20 h-20 rounded-full mx-auto"
            />
            <h4 className="mt-4 font-semibold">Emma</h4>
            <p className="text-gray-500 text-sm mt-2">
              Best platform I've used so far.
            </p>
          </div>

        </div>
      </div>

    </div>
  )
}

export default Home