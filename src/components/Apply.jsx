import React, { useState } from 'react'
import { Container, Form, Button, Card } from 'react-bootstrap'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { addApplicationAPI, getAJobAPI, updateAJobAPI } from '../services/allAPI'

const Apply = () => {

  const navigate=useNavigate()

  const [form, setForm] = useState({

    jobid:"",
    fullName: " ",
    email: "",
    phone: "",
    experience: "",
    education: "",
    skills: []

  })

  const location = useLocation();
  const { id } = location.state || {};

  const addApplication = async (id) => {

    alert("Application posting...")
    console.log(id);
    const newform={...form,jobid:id}
    console.log(newform);
    const result=await getAJobAPI(id)
    console.log(result.data);
    const job=result.data
    const newJob={...job,noa:job.noa+1}
    console.log(newJob);
    await updateAJobAPI(id,newJob)
    //setForm({...form,jobid:id})
    await addApplicationAPI(newform)
    navigate('/applicant')

  }



  return (
    <div>
      <div>
        <div className=' m-5  d-flex justify-content-between mt-5'>
          <h2>Please Fill the details</h2>
          <Link to={'/applicant'}><button style={{ backgroundColor: "#1C3F3A" }} className=' btn rounded-3 text-white'>back</button></Link>
        </div>
      </div>
      <div style={{ backgroundColor: "#E0EAE8" }} className=' p-5 d-flex justify-content-center'>
        <div className=' d-flex flex-column gap-3 w-50 align-items-center'>
          <input onChange={(e) => setForm({ ...form, fullName: e.target.value })} className=' form-control' type="text" placeholder='Full Name' />
          <input onChange={(e) => setForm({ ...form, email: e.target.value })} className=' form-control' type="text" placeholder='Email Id' />
          <input onChange={(e) => setForm({ ...form, phone: e.target.value })} className=' form-control' type="text" placeholder='Phone Number' />
          <input onChange={(e) => setForm({ ...form, experience: e.target.value })} className=' form-control' type="text" placeholder='Experiance' />
          <input onChange={(e) => setForm({ ...form, education: e.target.value })} className=' form-control' type="text" placeholder='Education' />
          <input onChange={(e) => setForm({ ...form, skills: e.target.value.split(",") })} className=' form-control' type="text" placeholder="Skills : Seperated by ' , ' coma!" />
          <button onClick={()=>addApplication(id)} style={{ backgroundColor: "#1C3F3A" }} className=' btn text-white'>Post Application</button>
        </div>
      </div>
    </div>
  )
}

export default Apply