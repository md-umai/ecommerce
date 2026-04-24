import React from 'react'
import { useState } from 'react'
function Contact() {

  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    gender: '',
    country: 'Australia',
    agree: false
  })

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // console.log(formData)
    if(!name || !email || age || gender || country || agree){
      setError('Please Fill all feilds')
    }
    else{
      setError('')
       alert('Form Submitted')
    }
   
  }
  return (
    <div>
      <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <div className="text-center lg:text-left">
            <h1 className="text-5xl font-bold">Get in touch with us today!</h1>
            <p className="py-6">
              Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
              quasi. In deleniti eaque aut repudiandae et a id nisi.
            </p>
          </div>
          <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
              <fieldset className="fieldset">
                <form onSubmit={handleSubmit}>
                <label className="label">Name</label>
                          <input
                            className="input"
                            type='text'
                            name='name'
                            value={formData.name}
                            onChange={handleChange}
                            placeholder='Enter Name'

                          />
                          <label className="label mt-3">Email</label>
                          <input
                            className="input"
                            type='email'
                            name='email'
                            value={formData.email}
                            onChange={handleChange}
                            placeholder='Enter Email'
                          />
                          <label className="label mt-3">Age</label>
                          <input
                            className="input"
                            type='number'
                            name='age'
                            value={formData.age}
                            onChange={handleChange}
                            placeholder='Enter Age'
                          />
                          <label className="label mt-3">Gender
                            <input
                              type='radio'
                              name='gender'
                              value='male'
                              checked={formData.gender === 'male'}
                              onChange={handleChange}
                            />Male
                            <input
                              type='radio'
                              name='gender'
                              value='female'
                              checked={formData.gender === 'female'}
                              onChange={handleChange}
                            />Female
                          </label><br/>
                          <label className="label mt-3">Country</label>
                          <select className="select" name="country" value={formData.country} onChange={handleChange} >
                            <option value="India">India</option>
                            <option value="Australia">Australia</option>
                            <option value="UK">UK</option>
                          </select>
                          <label className="label mt-3">
                            <input
                            className='checkbox'
                              type='checkbox'
                              name='agree'
                              checked={formData.agree}
                              onChange={handleChange}
                            />
                            I agree to terms and conditions
                          </label>
                          <button type='submit' className="btn btn-neutral m-5">Submit</button>
                          </form>
              </fieldset>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact