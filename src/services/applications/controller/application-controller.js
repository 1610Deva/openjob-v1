import applicationRepositories from "../repositories/application-repositories.js";

import AuthorizationError from "../../../exceptions/authorization-error.js";

import response from "../../../utils/response.js";

export const createApplication = async (req, res) => {
  const payload = res.locals.validated.body;
  const { id: authenticatedUserId } = req.user;

  if (payload.user_id !== authenticatedUserId) {
    throw new AuthorizationError("You cannot apply on behalf of another user");
  }

  const id = await applicationRepositories.addApplication({
    ...payload,
    user_id: authenticatedUserId,
  });

  return response(res, 201, "Application created successfully", { id });
};

export const getApplications = async (req, res) => {
  const applications = await applicationRepositories.getApplications();

  return response(res, 200, "Applications retrieved successfully", {
    applications,
  });
};

export const getApplicationById = async (req, res) => {
  const { id } = req.params;

  const application = await applicationRepositories.getApplicationById(id);

  return response(res, 200, "Application retrieved successfully", application);
};

export const getApplicationsByUserId = async (req, res) => {
  const { userId } = req.params;

  const applications = await applicationRepositories.getApplications({
    userId,
  });

  return response(res, 200, "Applications retrieved successfully", {
    applications,
  });
};

export const getApplicationsByJobId = async (req, res) => {
  const { jobId } = req.params;

  const applications = await applicationRepositories.getApplications({ jobId });

  return response(res, 200, "Applications retrieved successfully", {
    applications,
  });
};

export const editApplicationStatusById = async (req, res) => {
  const { id } = req.params;
  const { status } = res.locals.validated.body;

  await applicationRepositories.editApplicationStatusById(id, status);

  return response(res, 200, "Application status updated successfully");
};

export const deleteApplicationById = async (req, res) => {
  const { id } = req.params;

  await applicationRepositories.deleteApplicationById(id);

  return response(res, 200, "Application deleted successfully");
};
