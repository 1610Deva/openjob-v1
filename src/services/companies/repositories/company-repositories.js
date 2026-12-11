import { nanoid } from "nanoid";

import pool from "../../../config/database.js";

import NotFoundError from "../../../exceptions/not-found-error.js";
import InvariantError from "../../../exceptions/invariant-error.js";

class CompanyRepositories {
  async addCompany({ name, location, description }) {
    const id = `company-${nanoid(16)}`;

    const query = {
      text: `
        INSERT INTO companies (
          id,
          name,
          location,
          description
        )
        VALUES ($1, $2, $3, $4)
        RETURNING id
      `,
      values: [id, name, location, description ?? null],
    };

    const result = await pool.query(query);

    return result.rows[0].id;
  }

  async getCompanies() {
    const query = {
      text: `
        SELECT
          id,
          name,
          location,
          description,
          created_at,
          updated_at
        FROM companies
        ORDER BY created_at DESC
      `,
    };

    const result = await pool.query(query);

    return result.rows;
  }

  async getCompanyById(id) {
    const query = {
      text: `
        SELECT
          id,
          name,
          location,
          description,
          created_at,
          updated_at
        FROM companies
        WHERE id = $1
      `,
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Company not found");
    }

    return result.rows[0];
  }

  async editCompanyById(id, { name, location, description }) {
    const query = {
      text: `
        UPDATE companies
        SET
          name = $1,
          location = $2,
          description = $3,
          updated_at = NOW()
        WHERE id = $4
        RETURNING id
      `,
      values: [name, location, description ?? null, id],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Company not found");
    }
  }

  async deleteCompanyById(id) {
    const query = {
      text: `
        DELETE FROM companies
        WHERE id = $1
        RETURNING id
      `,
      values: [id],
    };

    try {
      const result = await pool.query(query);

      if (!result.rows.length) {
        throw new NotFoundError("Company not found");
      }
    } catch (error) {
      if (["23503", "23001"].includes(error.code)) {
        throw new InvariantError("Cannot delete a company with related jobs");
      }

      throw error;
    }
  }
}

export default new CompanyRepositories();
