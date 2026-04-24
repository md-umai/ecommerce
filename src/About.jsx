import React from "react";

const About = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-10 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-6">
          About Us
        </h1>

        {/* Intro */}
        <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
          Welcome to our store! We provide high-quality products at the best prices.
          Our goal is to give you a smooth and enjoyable shopping experience.
        </p>

        {/* Sections */}
        <div className="grid md:grid-cols-3 gap-8">

          {/* Mission */}
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              Our Mission
            </h2>
            <p className="text-gray-600">
              To deliver quality products with excellent customer service and
              create a trustworthy online shopping platform.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              Our Vision
            </h2>
            <p className="text-gray-600">
              To become a leading e-commerce platform by offering a wide range
              of products and seamless user experience.
            </p>
          </div>

          {/* Values */}
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              Our Values
            </h2>
            <p className="text-gray-600">
              Customer satisfaction, transparency, quality, and innovation are
              at the core of everything we do.
            </p>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="mt-12 text-center">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Why Choose Us?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            ✔ Wide product range <br />
            ✔ Affordable prices <br />
            ✔ Fast delivery <br />
            ✔ Secure payments
          </p>
        </div>

      </div>
    </div>
  );
};

export default About;