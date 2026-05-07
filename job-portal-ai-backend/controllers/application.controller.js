import { Application } from "../models/application.model.js";
import { Job } from "../models/job.model.js";
import { User } from "../models/user.model.js";

export const applyJob = async (req, res) => {
  try {
    const userId = req.id;
    const jobId = req.params.id;

    const user = await User.findById(userId);
    const job = await Job.findById(jobId);

    if (!user || !job) {
      return res.status(404).json({
        success: false,
        message: "User or job not found",
      });
    }

    if (user.role === "recruiter") {
      return res.status(403).json({
        success: false,
        message: "Recruiters cannot apply for jobs",
      });
    }

    if (job.candidateType === "student_fresher" && user.role !== "student") {
      return res.status(403).json({
        success: false,
        message: "This job is only for students/freshers",
      });
    }

    if (job.candidateType === "experienced" && user.role !== "experienced") {
      return res.status(403).json({
        success: false,
        message: "This job is only for experienced candidates",
      });
    }

    if (job.isClosed) {
      return res.status(403).json({
        success: false,
        message: "Applications are closed for this job",
      });
    }

    const userSkills = (user.profile.skills || []).map((s) =>
      s.toLowerCase().trim(),
    );

    const jobSkills = (job.requirements || []).map((s) =>
      s.toLowerCase().trim(),
    );

    const matchedSkills = jobSkills.filter((skill) =>
      userSkills.some(
        (userSkill) => userSkill.includes(skill) || skill.includes(userSkill),
      ),
    );

    const matchPercentage = jobSkills.length
      ? Math.round((matchedSkills.length / jobSkills.length) * 100)
      : 100;

    if (matchPercentage < 40) {
      return res.status(403).json({
        success: false,
        message: `You are not eligible to apply. Skill match is only ${matchPercentage}%. Required minimum is 40%.`,
      });
    }

    const alreadyApplied = await Application.findOne({
      job: jobId,
      applicant: userId,
    });

    if (alreadyApplied) {
      return res.status(400).json({
        success: false,
        message: "You have already applied for this job",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Resume is required to apply",
      });
    }

    const resumeText = req.file.buffer.toString("utf-8");

    await Application.create({
      job: jobId,
      applicant: userId,
      status: "pending",
      matchPercentage,
      resumeName: req.file.originalname,
      resumeText,
    });

    return res.status(201).json({
      success: true,
      message: `Application submitted successfully. Skill match: ${matchPercentage}%`,
    });
  } catch (error) {
    console.error("Apply Job Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to apply for job",
    });
  }
};

export const checkEligibility = async (req, res) => {
  try {
    const userId = req.id;
    const jobId = req.params.id;

    const user = await User.findById(userId);
    const job = await Job.findById(jobId);

    if (!user || !job) {
      return res.status(404).json({
        success: false,
        message: "User or job not found",
      });
    }

    const userSkills = (user.profile.skills || []).map((s) =>
      s.toLowerCase().trim(),
    );

    const jobSkills = (job.requirements || []).map((s) =>
      s.toLowerCase().trim(),
    );

    const matchedSkills = jobSkills.filter((skill) =>
      userSkills.some(
        (userSkill) => userSkill.includes(skill) || skill.includes(userSkill),
      ),
    );

    const missingSkills = jobSkills.filter(
      (skill) => !matchedSkills.includes(skill),
    );

    const matchPercentage = jobSkills.length
      ? Math.round((matchedSkills.length / jobSkills.length) * 100)
      : 100;

    let roleEligible = true;
    let roleMessage = "Eligible candidate type";

    if (user.role === "recruiter") {
      roleEligible = false;
      roleMessage = "Recruiters cannot apply for jobs";
    }

    if (job.candidateType === "student_fresher" && user.role !== "student") {
      roleEligible = false;
      roleMessage = "This job is only for students/freshers";
    }

    if (job.candidateType === "experienced" && user.role !== "experienced") {
      roleEligible = false;
      roleMessage = "This job is only for experienced candidates";
    }

    if (job.isClosed) {
      roleEligible = false;
      roleMessage = "Applications are closed for this job";
    }

    return res.status(200).json({
      success: true,
      matchPercentage,
      eligible: matchPercentage >= 40 && roleEligible,
      roleEligible,
      roleMessage,
      matchedSkills,
      missingSkills,
    });
  } catch (error) {
    console.error("Eligibility Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to check eligibility",
    });
  }
};

export const getApplicantsForRecruiter = async (req, res) => {
  try {
    const recruiterId = req.id;

    const jobs = await Job.find({ created_by: recruiterId }).select(
      "_id title companyName",
    );

    const jobIds = jobs.map((job) => job._id);

    const applications = await Application.find({ job: { $in: jobIds } })
      .populate("applicant", "fullname email phoneNumber role profile")
      .populate("job", "title companyName")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      applications,
    });
  } catch (error) {
    console.error("Get Recruiter Applicants Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch applicants",
    });
  }
};

export const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const applicationId = req.params.id;

    const allowed = ["pending", "shortlisted", "accepted", "rejected"];

    if (!allowed.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }

    const application = await Application.findById(applicationId);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    application.status = status;
    await application.save();

    return res.status(200).json({
      success: true,
      message: "Application status updated",
      application,
    });
  } catch (error) {
    console.error("Update Application Status Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to update status",
    });
  }
};

export const getMyApplications = async (req, res) => {
  try {
    const userId = req.id;

    const applications = await Application.find({ applicant: userId })
      .populate("job", "title companyName location salary experience jobType")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      applications,
    });
  } catch (error) {
    console.error("Get My Applications Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch applications",
    });
  }
};
