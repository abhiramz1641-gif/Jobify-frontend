import React from 'react'
import { IoIosArrowForward } from "react-icons/io";
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <div>

        <div className=' w-100 bg-white d-flex justify-content-between align-items-center pt-3 pb-3 flex-wrap'>

          <div className=' d-flex align-items-center flex-wrap'>
            <Link style={{textDecoration:"none"}} to={'/'} ><h1 style={{color:"#1C3F3A",fontWeight:"500",textDecoration:"none"}} className='ms-5'>JOBIFY</h1></Link>
  
            <div style={{marginLeft:"80px"}} className='d-flex gap-4'>
              <h5 style={{color:"#1C3F3A"}} className='me-4'>Features</h5>
              <h5 style={{color:"#1C3F3A"}} className='me-4'>Accounts</h5>
              <h5 style={{color:"#1C3F3A"}} className='me-4'>Company</h5>
              <h5 style={{color:"#1C3F3A"}} >Insights</h5>
            </div>
          </div>

          <div className=' me-5'>
            <Link to={'/login'}><button style={{color:"#1C3F3A"}} className=' btn me-3'>Login</button></Link>
            <Link to={'/login'}><button style={{background:"#1C3F3A"}} className=' btn text-white rounded-5' >Sign Up <IoIosArrowForward style={{marginBottom:"3px"}}/></button></Link>
          </div>


        </div>

    </div>
  )
}

export default Header