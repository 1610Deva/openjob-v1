import jobRepositories from "../repositories/job-repositories.js";

import response from "../../../utils/response.js";

export const createJob = async (req, res) => {
  const payload = res.locals.validated.body;

  const id = await jobRepositories.addJob(payload);

  return response(res, 201, "Job created successfully", { id });
};

export const getJobs = async (req, res) => {
  const { title, "company-name": companyName } = res.locals.validated.query;

  const jobs = await jobRepositories.getJobs({
    title,
    companyName,
  });

  return response(res, 200, "Jobs retrieved successfully", { jobs });
};

export const getJobById = async (req, res) => {
  const { id } = req.params;

  const job = await jobRepositories.getJobById(id);

  return response(res, 200, "Job retrieved successfully", job);
};

export const getJobsByCompanyId = async (req, res) => {
  const { companyId } = req.params;

  const jobs = await jobRepositories.getJobs({
    companyId,
  });

  return response(res, 200, "Jobs retrieved successfully", { jobs });
};

export const getJobsByCategoryId = async (req, res) => {
  const { categoryId } = req.params;

  const jobs = await jobRepositories.getJobs({
    categoryId,
  });

  return response(res, 200, "Jobs retrieved successfully", { jobs });
};

export const editJobById = async (req, res) => {
  const { id } = req.params;
  const payload = res.locals.validated.body;

  await jobRepositories.editJobById(id, payload);

  return response(res, 200, "Job updated successfully");
};

export const deleteJobById = async (req, res) => {
  const { id } = req.params;

  await jobRepositories.deleteJobById(id);

  return response(res, 200, "Job deleted successfully");
};
