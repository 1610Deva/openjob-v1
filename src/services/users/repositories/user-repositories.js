import bcrypt from "bcrypt";
import { nanoid } from "nanoid";

import pool from "../../../config/database.js";

import InvariantError from "../../../exceptions/invariant-error.js";
import NotFoundError from "../../../exceptions/not-found-error.js";

class UserRepositories {
  async addUser({ name, email, password, role }) {
    const id = `user-${nanoid(16)}`;
    const hashedPassword = await bcrypt.hash(password, 12);
    const normalizedEmail = email.toLowerCase();

    const query = {
      text: `
        INSERT INTO users (
          id,
          name,
          email,
          password,
          role
        )
        VALUES ($1, $2, $3, $4, $5)
        ON CONFLICT (email) DO NOTHING
        RETURNING id
      `,
      values: [id, name, normalizedEmail, hashedPassword, role],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new InvariantError("Email is already registered");
    }

    return result.rows[0].id;
  }

  async getUserById(id) {
    const query = {
      text: `
        SELECT
          id,
          name,
          email,
          role,
          created_at
        FROM users
        WHERE id = $1
      `,
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new NotFoundError("User not found");
    }

    return result.rows[0];
  }
}

export default new UserRepositories();
