import { nanoid } from "nanoid";

import pool from "../../../config/database.js";

import NotFoundError from "../../../exceptions/not-found-error.js";
import InvariantError from "../../../exceptions/invariant-error.js";

class CategoryRepositories {
  async addCategory({ name }) {
    const id = `category-${nanoid(16)}`;

    const query = {
      text: `
        INSERT INTO categories (id, name)
        VALUES ($1, $2)
        RETURNING id
      `,
      values: [id, name],
    };

    const result = await pool.query(query);

    return result.rows[0].id;
  }

  async getCategories() {
    const query = {
      text: `
        SELECT
          id,
          name,
          created_at,
          updated_at
        FROM categories
        ORDER BY created_at DESC
      `,
    };

    const result = await pool.query(query);

    return result.rows;
  }

  async getCategoryById(id) {
    const query = {
      text: `
        SELECT
          id,
          name,
          created_at,
          updated_at
        FROM categories
        WHERE id = $1
      `,
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Category not found");
    }

    return result.rows[0];
  }

  async editCategoryById(id, { name }) {
    const query = {
      text: `
        UPDATE categories
        SET
          name = $1,
          updated_at = NOW()
        WHERE id = $2
        RETURNING id
      `,
      values: [name, id],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("Category not found");
    }
  }

  async deleteCategoryById(id) {
    const query = {
      text: `
        DELETE FROM categories
        WHERE id = $1
        RETURNING id
      `,
      values: [id],
    };

    try {
      const result = await pool.query(query);

      if (!result.rows.length) {
        throw new NotFoundError("Category not found");
      }
    } catch (error) {
      if (["23503", "23001"].includes(error.code)) {
        throw new InvariantError("Cannot delete a category with related jobs");
      }

      throw error;
    }
  }
}

export default new CategoryRepositories();
