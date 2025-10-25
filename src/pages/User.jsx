import React from 'react'
import { Container, Row, Col, Card, Button } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'

const User = () => {

    return (
        <div>

            <div style={{backgroundColor:"#EBE8D8",height:"600px"}} className=' d-flex justify-content-center p-5'>
                <div  className="m-0 p-0 d-flex justify-content-center align-items-center rounded-5">
                    <div className=" text-center h-auto m-md-5 shadow-lg border-0 p-4 rounded-4 bg-white container-fluid">
                        <h4 style={{color:"#0A0C29"}} className="fw-bold mb-3">Post a Job</h4>
                        <p className="text-secondary">
                            Are you a recruiter or company looking to hire skilled professionals?
                            Post a job and find the right talent fast.
                        </p>
                        <Link to={'/hirer'}>
                          <Button style={{background:"#1C3F3A"}} variant="dark" className="  rounded-5 px-4 mt-3">
                              I'm Hiring
                          </Button>
                        </Link>
                    </div>
                    <div className=" h-auto text-center h-50 shadow-lg border-0 p-4 m-md-5 rounded-4 bg-white container-fluid">
                        <h4 style={{color:"#0A0C29"}} className="fw-bold mb-3">Find a Job</h4>
                        <p className="text-secondary">
                            Searching for opportunities that match your skills and interests?
                            Browse listings and apply instantly.
                        </p>
                        <Link to={'/applicant'}>
                          <Button style={{background:"#1C3F3A"}} variant="dark" className=" rounded-5 px-4 mt-3">
                              I'm Looking for Work
                          </Button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* <Container fluid className="d-flex justify-content-center align-items-center vh-100 bg-light">
        <Row className="text-center">
          <h2 className="mb-5 fw-bold text-dark">What would you like to do?</h2>

          <Col md={6} className="mb-4">
            <Card className="shadow-lg border-0 p-4 rounded-4">
              <Card.Body>
                <h4 className="fw-bold text-success mb-3">Post a Job</h4>
                <p className="text-secondary">
                  Are you a recruiter or company looking to hire skilled professionals?
                  Post a job and find the right talent fast.
                </p>
                <Button
                  variant="dark"
                  className="rounded-pill px-4 mt-3"
                >
                  I'm Hiring
                </Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6}>
            <Card className="shadow-lg border-0 p-4 rounded-4">
              <Card.Body>
                <h4 className="fw-bold text-success mb-3">Find a Job</h4>
                <p className="text-secondary">
                  Searching for opportunities that match your skills and interests?
                  Browse listings and apply instantly.
                </p>
                <Button
                  variant="dark"
                  className="rounded-pill px-4 mt-3"
                >
                  I'm Looking for Work
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container> */}
        </div>
    )
}

export default User