import React from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <>
        <div style={{ backgroundColor: "#E0EAE8", minHeight: "80vh", display: "flex", alignItems: "center" }}>
            <div className="w-100 d-flex flex-wrap justify-content-evenly bg-white p-5 m-5 rounded-3">
                <div className=" p-5 card border-1" style={{ borderRadius: "20px", backgroundColor: "#EBE8D8",width:"550px" }}>
                    <h2 style={{ color: "#0A0C29", fontWeight: "700" }}>Welcome To <span style={{color:"#0A0C29"}} className="fw-bold">JOBIFY</span></h2>
                    <p style={{ color: "#1C3F3A" }}>Login to continue.</p>
                    <div className=" mt-2">
                        <label htmlFor="">Email address</label>
                        <input className=" mt-1 form-control border border-black" placeholder="Enter email" type="text" />
                    </div>
                    <div className=" mt-3">
                        <label htmlFor="">Password</label>
                        <input className=" mt-1 form-control border border-black" placeholder="Password" type="text" />
                    </div>
                    <div className=" mt-3">
                        <Link to={'/user'}><button style={{backgroundColor:"#1C3F3A"}} className=" btn text-white w-100">Login</button></Link>
                    </div>
                    <h6 className=" mt-2">Do you have an account? <a style={{color:"#1C3F3A",cursor:"pointer"}} className=" fw-bold">Login</a></h6>
                </div>
                <div className="">
                    <img style={{width:"600px",height:"430px"}} className=" img-fluid rounded-4" src="/images/login.png" alt="" />
                </div>
            </div>
        </div>
    </>
  );
};

export default Login;
