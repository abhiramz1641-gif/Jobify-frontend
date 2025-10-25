import React, { useState } from 'react'
import { addApplicationAPI } from '../services/allAPI'
import { Link } from 'react-router-dom'

const Landing = () => {


  return (
    <div>

      <div className="container py-5">
        <div className="row align-items-center">
          {/* Left side */}
          <div className="col-md-6">
            <p style={{ color: "#1C3F3A" }} className=" fw-semibold">TRY IT NOW!</p>
            <h1 style={{ color: "#0A0C29" }} className="display-5 fw-bold">
              Change the way you <br /> find your next <span className="fst-italic">job</span>
            </h1>
            <p className="text-muted mb-4">
              From discovering opportunities to landing your dream role,
              <strong> Jobify </strong> helps you every step of the way — whether you're hiring or applying.
            </p>
            <Link to={'/login'}>
              <button style={{ background: "#1C3F3A" }} className=" text-white btn rounded-pill px-4 py-2">
                Get Started Now
              </button>
            </Link>
            <div className="mt-3">
              ⭐⭐⭐⭐⭐ <span className="fw-bold">5.0</span> from 500+ reviews
            </div>
          </div>

          {/* Right side */}
          <div className='col-md-6'>
            <img style={{ width: "600px" }} className='ms-5' src="/images/land.png" alt="landing" />
          </div>
        </div>
      </div>

      {/* Partner logos */}
      <div className="text-center mt-5 ">
        <hr className='mb-5' />
        <div className=" w-100 mt-5 d-flex justify-content-center justify-content-evenly gap-5 flex-wrap">
          <img src="/images/microsoft.png" alt="microsoft" height="50" />
          <img src="/images/slack.png" alt="slack" height="50" />
          <img src="/images/google.png" alt="google" height="50" className='mt-1' />
          <img src="/images/amazone.png" alt="amazon" height="50" className='mt-2' />
          <img src="/images/sf.png" alt="sf" height="70" />
        </div>
        <hr className=' mt-5' />
      </div>

      <div className=' m-5 p-5'>
        <img className=' w-100' src="/images/job.png" alt="" />
      </div>

    </div>
  )
}

export default Landing