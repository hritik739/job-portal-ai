import ManageJobs from "./pages/ManageJobs";

import RecruiterApplicants from "./pages/RecruiterApplicants";

<Route
  path="/recruiter/applicants"
  element={<RecruiterApplicants />}
/>

import MyApplications from "./pages/MyApplications";

import React from 'react';import{Routes,Route,Navigate}from'react-router-dom';import Navbar from '@/components/Navbar';import{useAuth}from'@/context/AuthContext';import Home from '@/pages/Home';import Login from '@/pages/Login';
import Profile from "./pages/Profile";
import Register from '@/pages/Register';import Jobs from '@/pages/Jobs';import JobDetails from '@/pages/JobDetails';import PostJob from '@/pages/PostJob';import Dashboard from '@/pages/Dashboard';import InterviewAI from '@/pages/InterviewAI';


function Protected({children}){const{user,loading}=useAuth();if(loading)return <div className="container">Loading...</div>;return user?children:<Navigate to="/login"/>}
export default function App(){return <><Navbar/><Routes><Route path="/" element={<Home/>}/><Route path="/login" element={<Login/>}/>
<Route path="/profile" element={<Profile />} />
<Route
  path="/recruiter/applicants"
  element={<RecruiterApplicants />}
/>
<Route path="/my-applications" element={<MyApplications />} />
<Route path="/manage-jobs" element={<ManageJobs />} />
<Route path="/register" element={<Register/>}/><Route path="/jobs" element={<Jobs/>}/><Route path="/jobs/:jobId" element={<JobDetails/>}/><Route path="/dashboard" element={<Protected><Dashboard/></Protected>}/>
<Route path="/post-job" element={<PostJob />} />
<Route path="/interview/:jobId" element={<Protected><InterviewAI/></Protected>}/></Routes></>}
