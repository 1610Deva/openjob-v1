/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
  pgm.createTable("bookmarks", {
    id: {
      type: "TEXT",
      primaryKey: true,
    },
    user_id: {
      type: "TEXT",
      notNull: true,
      references: "users(id)",
      onDelete: "CASCADE",
    },
    job_id: {
      type: "TEXT",
      notNull: true,
      references: "jobs(id)",
      onDelete: "CASCADE",
    },
    created_at: {
      type: "TIMESTAMPTZ",
      notNull: true,
      default: pgm.func("NOW()"),
    },
  });

  pgm.addConstraint("bookmarks", "unique_user_job_bookmark", {
    unique: ["user_id", "job_id"],
  });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.dropTable("bookmarks");
};
