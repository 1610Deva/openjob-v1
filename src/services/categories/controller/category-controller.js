import categoryRepositories from "../repositories/category-repositories.js";

import response from "../../../utils/response.js";

export const createCategory = async (req, res) => {
  const payload = res.locals.validated.body;

  const id = await categoryRepositories.addCategory(payload);

  return response(res, 201, "Category created successfully", { id });
};

export const getCategories = async (req, res) => {
  const categories = await categoryRepositories.getCategories();

  return response(res, 200, "Categories retrieved successfully", {
    categories,
  });
};

export const getCategoryById = async (req, res) => {
  const { id } = req.params;

  const category = await categoryRepositories.getCategoryById(id);

  return response(res, 200, "Category retrieved successfully", category);
};

export const editCategoryById = async (req, res) => {
  const { id } = req.params;
  const payload = res.locals.validated.body;

  await categoryRepositories.editCategoryById(id, payload);

  return response(res, 200, "Category updated successfully");
};

export const deleteCategoryById = async (req, res) => {
  const { id } = req.params;

  await categoryRepositories.deleteCategoryById(id);

  return response(res, 200, "Category deleted successfully");
};
