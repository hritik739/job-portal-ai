import { Job } from "../models/job.model.js";

export const postJob = async (req, res) => {
  try {
    const {
      title,
      companyName,
      location,
      salary,
      experience,
      jobType,
      candidateType,
      description,
      requirements,
      companyLogo,
    } = req.body;

    if (!title || !companyName || !location || !description || !requirements) {
      return res.status(400).json({
        success: false,
        message:
          "Title, company, location, description and requirements are required",
      });
    }

    const requirementsArray =
      typeof requirements === "string"
        ? requirements
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean)
        : requirements;

    const job = await Job.create({
      title,
      companyName,
      location,
      salary: salary || "",
      experience: experience || "",
      jobType: jobType || "",
      candidateType: candidateType || "both",
      description,
      requirements: requirementsArray,
      companyLogo: companyLogo || "",
      created_by: req.id,
      isClosed: false,
    });

    return res.status(201).json({
      success: true,
      message: "Job posted successfully",
      job,
    });
  } catch (error) {
    console.error("Post job error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to post job",
    });
  }
};

export const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      jobs,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch jobs",
    });
  }
};

export const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    return res.status(200).json({
      success: true,
      job,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch job",
    });
  }
};

export const closeJob = async (req, res) => {
  try {
    const jobId = req.params.id;
    const recruiterId = req.id;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    if (job.created_by.toString() !== recruiterId) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to close this job",
      });
    }

    job.isClosed = true;
    await job.save();

    return res.status(200).json({
      success: true,
      message: "Applications closed for this job",
      job,
    });
  } catch (error) {
    console.error("Close Job Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to close job",
    });
  }
};

export const deleteJob = async (req, res) => {
  try {
    const jobId = req.params.id;
    const recruiterId = req.id;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    if (job.created_by.toString() !== recruiterId) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to delete this job",
      });
    }

    await Job.findByIdAndDelete(jobId);

    return res.status(200).json({
      success: true,
      message: "Job deleted successfully",
    });
  } catch (error) {
    console.error("Delete Job Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete job",
    });
  }
};

export const getMyJobs = async (req, res) => {
  try {
    const recruiterId = req.id;

    const jobs = await Job.find({ created_by: recruiterId }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      jobs,
    });
  } catch (error) {
    console.error("Get My Jobs Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch your jobs",
    });
  }
};
