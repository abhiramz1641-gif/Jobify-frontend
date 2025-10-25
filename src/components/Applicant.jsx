import React, { useState, useEffect } from 'react'
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { showJobsAPI, deleteJobAPI } from '../services/allAPI'


const Applicant = () => {


    const [jobs, setJobs] = useState([])

    const showJobs = async () => {

        const result = await showJobsAPI()
        console.log(result.data);
        setJobs(result.data)


    }

    // const deleteJob = async (id) => {

    //     alert("are you sure...")
    //     setJobs(jobs.filter(f => f.id != id))
    //     await deleteJobAPI(id)


    // }


    useEffect(() => {
        showJobs()
    }, [])


    return (
        <div>

            <div style={{ backgroundColor: "#EBE8D8", minHeight: "100vh" }}>
                <div className=' p-5'>
                    <div className=' d-flex justify-content-between'>
                        <h1 className=' fw-bolder'>Applicants DashBoard</h1>
                        <Link to={'/user'}><button className=' btn text-white' style={{ backgroundColor: "#1C3F3A" }}>Back</button> </Link>
                    </div>
                    <div className=' m-2 d-flex justify-content-between mt-5'>
                        <h2>Available Jobs</h2>
                    </div>
                    <div className=' d-flex flex-wrap w-100 justify-content-between mt-5'>

                        {
                            jobs?.map(item => (
                                <div style={{ width: "650px" }} className=' card p-4 mb-3'>
                                    <div className=' d-flex justify-content-between'>
                                        <h4 className=' fw-bold mb-5'>{item.title}</h4>
                                        <Link to='/apply' state={{ id: item.id }}><button style={{ backgroundColor: "#E0EAE8" }} className='btn'>Apply</button></Link>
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

                    </div>
                </div>
            </div>

        </div>
    )
}

export default Applicant