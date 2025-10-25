import React, { useState, useEffect } from 'react'
import { Container, Card, Form, Button, Row, Col, Badge, ListGroup } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import Box from '@mui/material/Box'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import PropTypes from 'prop-types'
import { addJobAPI, showJobsAPI, showApplicationsAPI, deleteJobAPI } from '../services/allAPI'
import { MdDelete } from "react-icons/md";


const Hirer = () => {

  const [jobs, setJobs] = useState([])

  const showJobs = async () => {

    const result = await showJobsAPI()
    console.log(result.data);
    setJobs(result.data)

  }

  const deleteJob=async(id)=>{

    alert("are you sure...")
    setJobs(jobs.filter(f=>f.id!=id))
    await deleteJobAPI(id)
    

  }


  useEffect(() => {
    showJobs()
  }, [])


  return (
    <div style={{ backgroundColor: "#EBE8D8", minHeight: "100vh" }}>
      <div className=' p-5'>
        <div className=' d-flex justify-content-between'>
          <h1 className=' fw-bolder'>Hirers DashBoard</h1>
          <Link to={'/user'}><button className=' btn text-white' style={{ backgroundColor: "#1C3F3A" }}>Back</button> </Link> 
        </div>
        <div className=' m-2 d-flex justify-content-between mt-5'>
          <h2>Posted Jobs</h2>
          <Link to={'/hirers'}><button style={{ backgroundColor: "#1C3F3A" }} className=' btn rounded-3 text-white'>Post a Job</button></Link>
        </div>
        <div className=' d-flex flex-wrap w-100 justify-content-between mt-5'>

          {
            jobs?.map(item=>(
              <div style={{ width: "650px" }} className=' card p-4 mb-3'>
                <div className=' d-flex justify-content-between'>
                  <h4 className=' fw-bold mb-5'>{item.title}</h4>
                  <p style={{height:"25px",backgroundColor:"#E0EAE8"}} className=' rounded px-1'>Applications received {item.noa}</p>
                  <button onClick={()=>deleteJob(item.id)} style={{height:"30px",backgroundColor:"#E0EAE8"}} className=' p-0 border-0'><MdDelete style={{ color: "#1C3F3A",fontSize:"25px" }}/></button>
                </div>
               
                <div className=' d-flex flex-column'>
                  <h6><span className=' fw-bold'>Company :</span>{item.company}</h6>
                  <h6 className=' mt-1'><span className=' fw-bold'>Description :</span> {item.description}</h6>
                  <h6 className=' mt-1'><span className=' fw-bold'>Location :</span> {item.location}</h6>
                  <div className=' d-flex gap-1 mt-1'>
                    <h6 className=' fw-bold'>Skills : </h6>
                    <div>
                      <h6>{item.skills.join(" , ")}</h6>
                    </div>
                  </div>
                  <div className=' d-flex justify-content-between mt-1'>
                    <h6><span className=' fw-bold'>Type:</span> {item.type}</h6>
                    <h6 className=' text-end'><span className=' fw-bold'>Salary :</span>{item.salary}</h6>
                  </div>
                </div>
              </div>

            ))
          }

          {/* <div style={{width:"650px"}} className=' card p-3 mb-3'>
            <h4 className=' fw-bold mb-5'>Company</h4>
            <div className=' d-flex flex-column'>
              <h5><span className=' fw-bold'>Title :</span> Backend Engineer</h5>
              <h6 className=' mt-3'><span className=' fw-bold'>Description :</span> Backend Engineer position with focus on API development...</h6>
              <p className=' mt-3'><span className=' fw-bold'>Location :</span> Remote</p>
              <div className=' d-flex gap-1 mt-1'>
                <p className=' fw-bold'>Skills : </p>
                <div>
                  <p>Node</p>
                </div>
              </div>
              <div className=' d-flex justify-content-between mt-1'>
                <p><span className=' fw-bold'>Type:</span> FullTime</p>
                <p className=' text-end mt-2'><span className=' fw-bold'>Salary :</span> $90k-$120k</p>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  )
}

export default Hirer