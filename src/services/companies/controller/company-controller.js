import companyRepositories from "../repositories/company-repositories.js";

import response from "../../../utils/response.js";

export const createCompany = async (req, res) => {
  const payload = res.locals.validated.body;

  const id = await companyRepositories.addCompany(payload);

  return response(res, 201, "Company created successfully", { id });
};

export const getCompanies = async (req, res) => {
  const companies = await companyRepositories.getCompanies();

  return response(res, 200, "Companies retrieved successfully", { companies });
};

export const getCompanyById = async (req, res) => {
  const { id } = req.params;

  const company = await companyRepositories.getCompanyById(id);

  return response(res, 200, "Company retrieved successfully", company);
};

export const editCompanyById = async (req, res) => {
  const { id } = req.params;
  const payload = res.locals.validated.body;

  await companyRepositories.editCompanyById(id, payload);

  return response(res, 200, "Company updated successfully");
};

export const deleteCompanyById = async (req, res) => {
  const { id } = req.params;

  await companyRepositories.deleteCompanyById(id);

  return response(res, 200, "Company deleted successfully");
};
