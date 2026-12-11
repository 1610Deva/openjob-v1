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
  pgm.createTable("jobs", {
    id: {
      type: "TEXT",
      primaryKey: true,
    },
    company_id: {
      type: "TEXT",
      notNull: true,
      references: "companies(id)",
      onDelete: "RESTRICT",
    },
    category_id: {
      type: "TEXT",
      notNull: true,
      references: "categories(id)",
      onDelete: "RESTRICT",
    },
    title: {
      type: "TEXT",
      notNull: true,
    },
    description: {
      type: "TEXT",
      notNull: true,
    },
    job_type: {
      type: "TEXT",
      notNull: true,
    },
    experience_level: {
      type: "TEXT",
      notNull: true,
    },
    location_type: {
      type: "TEXT",
      notNull: true,
    },
    location_city: {
      type: "TEXT",
    },
    salary_min: {
      type: "INTEGER",
    },
    salary_max: {
      type: "INTEGER",
    },
    is_salary_visible: {
      type: "BOOLEAN",
      notNull: true,
      default: false,
    },
    status: {
      type: "TEXT",
      notNull: true,
      default: "open",
    },
    created_at: {
      type: "TIMESTAMPTZ",
      notNull: true,
      default: pgm.func("NOW()"),
    },
    updated_at: {
      type: "TIMESTAMPTZ",
      notNull: true,
      default: pgm.func("NOW()"),
    },
  });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.dropTable("jobs");
};
