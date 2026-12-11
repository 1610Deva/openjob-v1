# OpenJob RESTful API V1

RESTful API untuk katalog lowongan pekerjaan, lamaran, bookmark, serta profil pengguna. Dibangun menggunakan Express.js, PostgreSQL, node-pg-migrate, Joi, JWT, dan bcrypt dengan JavaScript ES Modules.

## Requirements

- Node.js 22.13+ dalam seri 22 (sesuai engine dependencies pada lockfile yang diaudit).
- PostgreSQL dan akun database dengan izin menjalankan migrations.
- npm dan Postman.

## Local setup

1. Jalankan `npm ci` dari root project.
2. Salin `.env.example` menjadi `.env` dan isi kredensial database serta dua JWT secret yang kuat dan berbeda. Jangan commit `.env`.
3. Buat database kosong sesuai `PGDATABASE`. Gunakan database terpisah untuk pengujian.
4. Jalankan perintah berikut secara berurutan:

```bash
node scripts/check-db.js
npm run migrate -- up
npm run start:dev
```

Server default: `http://localhost:3000`. Health check: `GET /health`.

## API endpoints

| Method | Path | Auth |
|---|---|---|
| POST | `/users` | Public |
| GET | `/users/:id` | Public |
| GET | `/companies` | Public |
| GET | `/companies/:id` | Public |
| GET | `/categories` | Public |
| GET | `/categories/:id` | Public |
| GET | `/jobs` | Public |
| GET | `/jobs/:id` | Public |
| GET | `/jobs/company/:companyId` | Public |
| GET | `/jobs/category/:categoryId` | Public |
| POST | `/authentications` | Public |
| PUT | `/authentications` | Public |
| POST | `/companies` | Bearer |
| PUT | `/companies/:id` | Bearer |
| DELETE | `/companies/:id` | Bearer |
| POST | `/categories` | Bearer |
| PUT | `/categories/:id` | Bearer |
| DELETE | `/categories/:id` | Bearer |
| POST | `/jobs` | Bearer |
| PUT | `/jobs/:id` | Bearer |
| DELETE | `/jobs/:id` | Bearer |
| POST | `/applications` | Bearer |
| GET | `/applications` | Bearer |
| GET | `/applications/:id` | Bearer |
| GET | `/applications/user/:userId` | Bearer |
| GET | `/applications/job/:jobId` | Bearer |
| PUT | `/applications/:id` | Bearer |
| DELETE | `/applications/:id` | Bearer |
| POST | `/jobs/:jobId/bookmark` | Bearer |
| GET | `/jobs/:jobId/bookmark/:id` | Bearer |
| DELETE | `/jobs/:jobId/bookmark` | Bearer |
| GET | `/bookmarks` | Bearer |
| GET | `/profile` | Bearer |
| GET | `/profile/applications` | Bearer |
| GET | `/profile/bookmarks` | Bearer |
| DELETE | `/authentications` | Bearer |

Protected routes require `Authorization: Bearer <accessToken>`. Access token lifetime: 10800 seconds (3 hours). `GET /jobs` supports `title` and `company-name` query parameters, including combined filters.

## Database

Seven business tables: users, authentications, companies, categories, jobs, applications, bookmarks. Migrations are in `migrations/`. The ERD is included as `ERD-OpenJob-versi-1.png`.

## Testing

Use the unmodified official Dicoding Postman collection and its environment with `port=3000`. Run all requests in the original order using a clean migrated testing database and one iteration. Restart the server after editing `.env`.

Final official run reported by the developer: 296/296 assertions passed (243 mandatory, 53 optional). Security smoke testing reported: 241/241 assertions passed. These are results from the local development environment, not tests executed by this documentation generator.

## Scope and security notes

This project is a coursework submission. Following the Objective 14 patch, application access is scoped to the authenticated owner, closed jobs reject new applications, and hidden salaries return null. Production deployment would require a separate role/permission model for recruiter and administrator actions, stricter token ownership policy, and rate limiting. The official contract allows ordinary authenticated users to perform management operations; this is not a production authorization model.
