import axios from "axios";

const API_URL = "http://localhost:8000/api/v1";

const axiosInstance = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

export const checkEligibility = (jobId) =>
  axiosInstance.get(`/applications/eligibility/${jobId}`);

export const authAPI = {
  register: (data) => axiosInstance.post("/auth/register", data),

  login: (data) => axiosInstance.post("/auth/login", data),

  logout: () => axiosInstance.get("/auth/logout"),

  getMe: () => axiosInstance.get("/auth/me"),

  updateProfile: (data) => axiosInstance.put("/auth/profile", data),
};

export const jobAPI = {
  getAllJobs: () => axiosInstance.get("/jobs/get"),

  getMyJobs: () => axiosInstance.get("/jobs/my-jobs"),

  getJobById: (id) => axiosInstance.get(`/jobs/get/${id}`),

  createJob: (data) => axiosInstance.post("/jobs/post", data),

  closeJob: (jobId) => axiosInstance.put(`/jobs/close/${jobId}`),

  deleteJob: (jobId) => axiosInstance.delete(`/jobs/delete/${jobId}`),
};

export const applicationAPI = {
  applyJob: (jobId, formData) =>
    axiosInstance.post(`/applications/apply/${jobId}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }),

  checkEligibility: (jobId) =>
    axiosInstance.get(`/applications/eligibility/${jobId}`),

  getRecruiterApplicants: () =>
    axiosInstance.get("/applications/recruiter/applicants"),

  updateStatus: (applicationId, status) =>
    axiosInstance.put(`/applications/status/${applicationId}`, {
      status,
    }),

  getMyApplications: () => axiosInstance.get("/applications/my-applications"),
};
export const predictSalary = (data) => axiosInstance.post("/ai/salary", data);

export const generateInterviewQuestions = (jobId) =>
  axiosInstance.get(`/ai/interview/${jobId}`);

export const evaluateInterview = (jobId, answers) =>
  axiosInstance.post(`/ai/interview/${jobId}/evaluate`, { answers });

export const checkJobFit = (jobId, data) =>
  axiosInstance.post(`/ai/job-fit/${jobId}`, data);

export default axiosInstance;

export const checkResumeATS = (jobId, formData) =>
  axiosInstance.post(`/ai/resume-ats/${jobId}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
    withCredentials: true,
  });

export const improveResume = (data) =>
  axiosInstance.post("/ai/improve-resume", data);

export const evaluateAnswer = (data) =>
  axiosInstance.post("/ai/evaluate-answer", data);
