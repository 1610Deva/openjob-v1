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
   pgm.createTable('applications', {
    id: {
      type: 'TEXT',
      primaryKey: true,
    },
    user_id: {
      type: 'TEXT',
      notNull: true,
      references: 'users(id)',
      onDelete: 'RESTRICT',
    },
    job_id: {
      type: 'TEXT',
      notNull: true,
      references: 'jobs(id)',
      onDelete: 'RESTRICT',
    },
    status: {
      type: 'TEXT',
      notNull: true,
      default: 'pending',
    },
    created_at: {
      type: 'TIMESTAMPTZ',
      notNull: true,
      default: pgm.func('NOW()'),
    },
    updated_at: {
      type: 'TIMESTAMPTZ',
      notNull: true,
      default: pgm.func('NOW()'),
    },
  });

  pgm.addConstraint(
    'applications',
    'unique_user_job_application',
    {
      unique: ['user_id', 'job_id'],
    },
  );
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.dropTable('applications');
};
