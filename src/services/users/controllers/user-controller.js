import userRepositories from "../repositories/user-repositories.js";

import response from "../../../utils/response.js";

export const createUser = async (req, res) => {
  const { name, email, password, role } = res.locals.validated.body;

  const id = await userRepositories.addUser({
    name,
    email,
    password,
    role,
  });

  return response(res, 201, "User created successfully", { id });
};

export const getUserById = async (req, res) => {
  const { id } = req.params;

  const user = await userRepositories.getUserById(id);

  return response(res, 200, "User retrieved successfully", user);
};
