import { createHash } from "node:crypto";
import { nanoid } from "nanoid";

import pool from "../../../config/database.js";
import InvariantError from "../../../exceptions/invariant-error.js";

class AuthenticationRepositories {
  hashToken(token) {
    return createHash("sha256").update(token).digest("hex");
  }

  async addToken(token, userId) {
    const id = `auth-${nanoid(16)}`;
    const tokenHash = this.hashToken(token);

    const query = {
      text: `
        INSERT INTO authentications (
          id,
          user_id,
          token_hash
        )
        VALUES ($1, $2, $3)
      `,
      values: [id, userId, tokenHash],
    };

    await pool.query(query);
  }

  async verifyToken(token, userId) {
    const tokenHash = this.hashToken(token);

    const query = {
      text: `
        SELECT id
        FROM authentications
        WHERE token_hash = $1
          AND user_id = $2
      `,
      values: [tokenHash, userId],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new InvariantError("Refresh token is not registered");
    }
  }

  async deleteToken(token, userId) {
    const tokenHash = this.hashToken(token);

    const query = {
      text: `
        DELETE FROM authentications
        WHERE token_hash = $1
          AND user_id = $2
        RETURNING id
      `,
      values: [tokenHash, userId],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new InvariantError("Refresh token is not registered");
    }
  }


}

export default new AuthenticationRepositories();
