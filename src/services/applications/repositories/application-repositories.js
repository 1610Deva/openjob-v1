import { nanoid } from "nanoid";

import pool from "../../../config/database.js";

import NotFoundError from "../../../exceptions/not-found-error.js";
import InvariantError from "../../../exceptions/invariant-error.js";

const applicationSelectQuery = `
  SELECT
    applications.*,
    users.name AS user_name,
    jobs.title AS job_title,
    companies.name AS company_name
  FROM applications
  JOIN users
    ON users.id = applications.user_id
  JOIN jobs
    ON jobs.id = applications.job_id
  JOIN companies
    ON companies.id = jobs.company_id
`;

class ApplicationRepositories {
  async addApplication({ user_id, job_id, status }) {
    const id = `application-${nanoid(16)}`;

    const query = {
      text: `
        INSERT INTO applications (
          id,
          user_id,
          job_id,
          status
        )
        VALUES ($1, $2, $3, $4)
        ON CONFLICT (user_id, job_id)
        DO NOTHING
        RETURNING id
      `,
      values: [id, user_id, job_id, status ?? "pending"],
    };

    try {
      const result = await pool.query(query);

      if (!result.rows.length) {
        throw new InvariantError("User has already applied for this job");
      }

      return result.rows[0].id;
    } catch (error) {
      if (error.code === "23503") {
        throw new InvariantError("User or job does not exist");
      }

      throw error;
    }
  }

  async getApplications({ userId, jobId } = {}) {
    const conditions = [];
    const values = [];

    if (userId !== undefined) {
      values.push(userId);

      conditions.push(`applications.user_id = $${values.length}`);
    }

    if (jobId !== undefined) {
      values.push(jobId);

      conditions.push(`applications.job_id = $${values.length}`);
    }

    const whereClause = conditions.length
      ? `WHERE ${conditions.join(" AND ")}`
      : "";

    const query = {
      text: `
        ${applicationSelectQuery}
        ${whereClause}
        ORDER BY applications.created_at DESC
      `,
      values,
    };

    const result = await pool.query(query);

    return result.rows;
  }

  async getApplicationById(id) {
    const query = {
      text: `
        ${applicationSelectQuery}
        WHERE applications.id = $1
      `,
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Application not found");
    }

    return result.rows[0];
  }

  async editApplicationStatusById(id, status) {
    const query = {
      text: `
        UPDATE applications
        SET
          status = $1,
          updated_at = NOW()
        WHERE id = $2
        RETURNING id
      `,
      values: [status, id],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Application not found");
    }
  }

  async deleteApplicationById(id) {
    const query = {
      text: `
        DELETE FROM applications
        WHERE id = $1
        RETURNING id
      `,
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Application not found");
    }
  }
}

export default new ApplicationRepositories();
