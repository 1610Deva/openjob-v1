import userRepositories from "../../users/repositories/user-repositories.js";

import applicationRepositories from "../../applications/repositories/application-repositories.js";

import bookmarkRepositories from "../../bookmarks/repositories/bookmark-repositories.js";

import response from "../../../utils/response.js";

export const getProfile = async (req, res) => {
  const { id: userId } = req.user;

  const user = await userRepositories.getUserById(userId);

  return response(res, 200, "Profile retrieved successfully", user);
};

export const getProfileApplications = async (req, res) => {
  const { id: userId } = req.user;

  const applications = await applicationRepositories.getApplications({
    userId,
  });

  return response(res, 200, "Profile applications retrieved successfully", {
    applications,
  });
};

export const getProfileBookmarks = async (req, res) => {
  const { id: userId } = req.user;

  const bookmarks = await bookmarkRepositories.getBookmarks(userId);

  return response(res, 200, "Profile bookmarks retrieved successfully", {
    bookmarks,
  });
};
