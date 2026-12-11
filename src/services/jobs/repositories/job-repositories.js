import { nanoid } from "nanoid";

import pool from "../../../config/database.js";

import NotFoundError from "../../../exceptions/not-found-error.js";
import InvariantError from "../../../exceptions/invariant-error.js";

const jobSelectQuery = `
  SELECT
    jobs.id,
    jobs.company_id,
    jobs.category_id,
    jobs.title,
    jobs.description,
    jobs.job_type,
    jobs.experience_level,
    jobs.location_type,
    jobs.location_city,
    CASE WHEN jobs.is_salary_visible THEN jobs.salary_min ELSE NULL END AS salary_min,
    CASE WHEN jobs.is_salary_visible THEN jobs.salary_max ELSE NULL END AS salary_max,
    jobs.is_salary_visible,
    jobs.status,
    jobs.created_at,
    jobs.updated_at,
    companies.name AS company_name,
    categories.name AS category_name
  FROM jobs
  JOIN companies
    ON companies.id = jobs.company_id
  JOIN categories
    ON categories.id = jobs.category_id
`;

class JobRepositories {
  async addJob({
    company_id,
    category_id,
    title,
    description,
    job_type,
    experience_level,
    location_type,
    location_city,
    salary_min,
    salary_max,
    is_salary_visible,
    status,
  }) {
    const id = `job-${nanoid(16)}`;

    const query = {
      text: `
        INSERT INTO jobs (
          id,
          company_id,
          category_id,
          title,
          description,
          job_type,
          experience_level,
          location_type,
          location_city,
          salary_min,
          salary_max,
          is_salary_visible,
          status
        )
        VALUES (
          $1, $2, $3, $4, $5, $6, $7,
          $8, $9, $10, $11, $12, $13
        )
        RETURNING id
      `,
      values: [
        id,
        company_id,
        category_id,
        title,
        description,
        job_type,
        experience_level,
        location_type,
        location_city ?? null,
        salary_min ?? null,
        salary_max ?? null,
        is_salary_visible ?? false,
        status ?? "open",
      ],
    };

    try {
      const result = await pool.query(query);

      return result.rows[0].id;
    } catch (error) {
      if (error.code === "23503") {
        throw new InvariantError("Company or category does not exist");
      }

      throw error;
    }
  }

  async getJobs({ companyId, categoryId, title, companyName } = {}) {
    const conditions = [];
    const values = [];

    const escapeLike = (value) => value.replace(/[\\%_]/g, "\\$&");

    if (companyId !== undefined) {
      values.push(companyId);

      conditions.push(`jobs.company_id = $${values.length}`);
    }

    if (categoryId !== undefined) {
      values.push(categoryId);

      conditions.push(`jobs.category_id = $${values.length}`);
    }

    if (title) {
      values.push(`%${escapeLike(title)}%`);

      conditions.push(`jobs.title ILIKE $${values.length}`);
    }

    if (companyName) {
      values.push(`%${escapeLike(companyName)}%`);

      conditions.push(`companies.name ILIKE $${values.length}`);
    }

    const whereClause = conditions.length
      ? `WHERE ${conditions.join(" AND ")}`
      : "";

    const query = {
      text: `
      ${jobSelectQuery}
      ${whereClause}
      ORDER BY jobs.created_at DESC
    `,
      values,
    };

    const result = await pool.query(query);

    return result.rows;
  }

  async getJobById(id) {
    const query = {
      text: `
        ${jobSelectQuery}
        WHERE jobs.id = $1
      `,
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Job not found");
    }

    return result.rows[0];
  }

  async editJobById(
    id,
    {
      company_id,
      category_id,
      title,
      description,
      job_type,
      experience_level,
      location_type,
      location_city,
      salary_min,
      salary_max,
      is_salary_visible,
      status,
    },
  ) {
    const query = {
      text: `
        UPDATE jobs
        SET
          company_id = $1,
          category_id = $2,
          title = $3,
          description = $4,
          job_type = $5,
          experience_level = $6,
          location_type = $7,
          location_city = $8,
          salary_min = $9,
          salary_max = $10,
          is_salary_visible = $11,
          status = $12,
          updated_at = NOW()
        WHERE id = $13
        RETURNING id
      `,
      values: [
        company_id,
        category_id,
        title,
        description,
        job_type,
        experience_level,
        location_type,
        location_city ?? null,
        salary_min ?? null,
        salary_max ?? null,
        is_salary_visible ?? false,
        status ?? "open",
        id,
      ],
    };

    try {
      const result = await pool.query(query);

      if (!result.rows.length) {
        throw new NotFoundError("Job not found");
      }
    } catch (error) {
      if (error.code === "23503") {
        throw new InvariantError("Company or category does not exist");
      }

      throw error;
    }
  }

  async deleteJobById(id) {
    const query = {
      text: `
        DELETE FROM jobs
        WHERE id = $1
        RETURNING id
      `,
      values: [id],
    };

    try {
      const result = await pool.query(query);

      if (!result.rows.length) {
        throw new NotFoundError("Job not found");
      }
    } catch (error) {
      if (["23503", "23001"].includes(error.code)) {
        throw new InvariantError(
          "Cannot delete a job with related applications",
        );
      }

      throw error;
    }
  }
}

export default new JobRepositories();
