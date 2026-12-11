import bookmarkRepositories from "../repositories/bookmark-repositories.js";

import response from "../../../utils/response.js";

export const createBookmark = async (req, res) => {
  const { id: userId } = req.user;
  const { jobId } = req.params;

  const id = await bookmarkRepositories.addBookmark(userId, jobId);

  return response(res, 201, "Bookmark created successfully", { id });
};

export const getBookmarks = async (req, res) => {
  const { id: userId } = req.user;

  const bookmarks = await bookmarkRepositories.getBookmarks(userId);

  return response(res, 200, "Bookmarks retrieved successfully", { bookmarks });
};

export const getBookmarkById = async (req, res) => {
  const { id: userId } = req.user;
  const { id, jobId } = req.params;

  const bookmark = await bookmarkRepositories.getBookmarkById(
    id,
    userId,
    jobId,
  );

  return response(res, 200, "Bookmark retrieved successfully", bookmark);
};

export const deleteBookmark = async (req, res) => {
  const { id: userId } = req.user;
  const { jobId } = req.params;

  await bookmarkRepositories.deleteBookmark(userId, jobId);

  return response(res, 200, "Bookmark deleted successfully");
};
