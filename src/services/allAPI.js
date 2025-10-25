import {commonApi} from './commonAPI'
import {serverURL} from './serverURL'

//Adding application
export const addApplicationAPI=async(reqBody)=>{
    return await commonApi("post",`${serverURL}/applications`,reqBody)
}

export const showJobsAPI = async () => {
    return await commonApi("get", `${serverURL}/jobs`, "")
}

// Add job posting API
export const addJobAPI = async (reqBody) => {
    return await commonApi("post", `${serverURL}/jobs`, reqBody)
}

//updating no of job
export const updateAJobAPI = async (id,reqBody) => {
    return await commonApi("put", `${serverURL}/jobs/${id}`,reqBody)
}

//get a job
export const getAJobAPI = async (id) => {
    return await commonApi("get", `${serverURL}/jobs/${id}`,"")
}

export const deleteJobAPI = async (id) => {
    return await commonApi("delete", `${serverURL}/jobs/${id}`, "")
}

// Fetch applications. If your backend supports query param e.g. ?jobId=..., pass jobId; otherwise update path accordingly.
 export const showApplicationsAPI = async (jobId = "") => {
     const url = jobId ? `${serverURL}/applications?jobId=${jobId}` : `${serverURL}/applications`
     return await commonApi("get", url, "")
}

