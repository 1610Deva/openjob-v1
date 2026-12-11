import { nanoid } from "nanoid";

import pool from "../../../config/database.js";

import NotFoundError from "../../../exceptions/not-found-error.js";
import InvariantError from "../../../exceptions/invariant-error.js";

const bookmarkSelectQuery = `
  SELECT
    bookmarks.*,
    jobs.title AS job_title,
    companies.name AS company_name,
    categories.name AS category_name
  FROM bookmarks
  JOIN jobs
    ON jobs.id = bookmarks.job_id
  JOIN companies
    ON companies.id = jobs.company_id
  JOIN categories
    ON categories.id = jobs.category_id
`;

class BookmarkRepositories {
  async addBookmark(userId, jobId) {
    const id = `bookmark-${nanoid(16)}`;

    const query = {
      text: `
        INSERT INTO bookmarks (
          id,
          user_id,
          job_id
        )
        VALUES ($1, $2, $3)
        ON CONFLICT (user_id, job_id)
        DO NOTHING
        RETURNING id
      `,
      values: [id, userId, jobId],
    };

    try {
      const result = await pool.query(query);

      if (!result.rows.length) {
        throw new InvariantError("Job is already bookmarked");
      }

      return result.rows[0].id;
    } catch (error) {
      if (error.code === "23503") {
        throw new InvariantError("User or job does not exist");
      }

      throw error;
    }
  }

  async getBookmarks(userId) {
    const query = {
      text: `
        ${bookmarkSelectQuery}
        WHERE bookmarks.user_id = $1
        ORDER BY bookmarks.created_at DESC
      `,
      values: [userId],
    };

    const result = await pool.query(query);

    return result.rows;
  }

  async getBookmarkById(id, userId, jobId) {
    const query = {
      text: `
        ${bookmarkSelectQuery}
        WHERE bookmarks.id = $1
          AND bookmarks.user_id = $2
          AND bookmarks.job_id = $3
      `,
      values: [id, userId, jobId],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Bookmark not found");
    }

    return result.rows[0];
  }

  async deleteBookmark(userId, jobId) {
    const query = {
      text: `
        DELETE FROM bookmarks
        WHERE user_id = $1
          AND job_id = $2
        RETURNING id
      `,
      values: [userId, jobId],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Bookmark not found");
    }
  }
}

export default new BookmarkRepositories();
