import React, { useState, useEffect } from 'react'
import { Container, Row, Col, Card, Button, ListGroup, Badge } from 'react-bootstrap'
import { showJobsAPI, showApplicationsAPI,addJobAPI } from '../services/allAPI'
import { Link, useNavigate } from 'react-router-dom'

const HirerDashboard = () => {

  const [form, setForm] = useState({

    title: " ",
    noa:0,
    company: "",
    location: "",
    salary: "",
    type: "",
    description: "",
    skills: []

  })

  const addJobb = async () => {

    alert("job posting...")
    console.log(form);
    addJobAPI(form)

  }

  return (
    <div>
      <div>
        <div className=' m-5  d-flex justify-content-between mt-5'>
          <h2>Please Fill the details</h2>
          <Link to={'/hirer'}><button style={{ backgroundColor: "#1C3F3A" }} className=' btn rounded-3 text-white'>back</button></Link>
        </div>
      </div>
      <div style={{ backgroundColor: "#E0EAE8" }} className=' p-5 d-flex justify-content-center'>
        <div className=' d-flex flex-column gap-3 w-50 align-items-center'>
          <input onChange={(e) => setForm({ ...form, title: e.target.value })} className=' form-control' type="text" placeholder='Job Title' />
          <input onChange={(e) => setForm({ ...form, company: e.target.value })} className=' form-control' type="text" placeholder='Company Name' />
          <input onChange={(e) => setForm({ ...form, description: e.target.value })} className=' form-control' type="text" placeholder='Description' />
          <input onChange={(e) => setForm({ ...form, location: e.target.value })} className=' form-control' type="text" placeholder='Location' />
          <input onChange={(e) => setForm({ ...form, type: e.target.value })} className=' form-control' type="text" placeholder='Type eg: Remote,Full-time ...' />
          <input onChange={(e) => setForm({ ...form, skills: e.target.value.split(",") })} className=' form-control' type="text" placeholder="Skills : Seperated by ' , ' coma!" />
          <input onChange={(e) => setForm({ ...form, salary: e.target.value })} className=' form-control' type="text" placeholder='Salary' />
          <Link to={'/hirer'}><button onClick={addJobb} style={{ backgroundColor: "#1C3F3A" }} className=' btn text-white'>Post Job</button></Link>
        </div>
      </div>
    </div>
  )
}

export default HirerDashboard