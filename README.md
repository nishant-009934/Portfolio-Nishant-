# Smart Portfolio Website CMS

A full-stack portfolio website with public pages and a protected CMS admin panel.

## Stack

- React, Vite, Tailwind CSS, Framer Motion
- Node.js, Express.js, MongoDB, Mongoose
- JWT auth with bcrypt password hashing
- Multer image uploads streamed to Cloudinary
- Axios, React Context, react-hot-toast, React Quill

## Project Structure

```txt
client/   React frontend
server/   Express API, Mongoose models, controllers, routes, middleware
```

## Setup

1. Install dependencies:

```bash
npm run install:all
```

2. Create environment files:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

3. Fill `server/.env` with MongoDB, JWT, and Cloudinary credentials.

4. Seed the default admin:

```bash
npm run seed
```

The seed uses `ADMIN_EMAIL` and `ADMIN_PASSWORD` from `server/.env`.

5. Start the API and frontend in separate terminals:

```bash
npm run dev:server
npm run dev:client
```

Frontend: `http://localhost:5173`

API: `http://localhost:5000/api`

## Main Routes

- Public: `/`, `/projects`, `/blog`, `/blog/:slug`, `/testimonials`
- Admin login: `/login`
- Admin CMS: `/admin/dashboard`, `/admin/projects`, `/admin/blogs`, `/admin/testimonials`, `/admin/messages`

## API Endpoints

- `POST /api/auth/login`
- `GET /api/projects`, `GET /api/projects/:id`, admin `POST`, `PUT`, `DELETE`
- `GET /api/blogs`, `GET /api/blogs/:slug`, admin `GET /api/blogs/admin/all`, `POST`, `PUT`, `DELETE`
- `GET /api/testimonials`, admin `POST`, `PUT`, `DELETE`
- `POST /api/contact`, admin `GET`, `PATCH /api/contact/:id/read`, `DELETE`
- `GET /api/dashboard` admin

## Notes

- If Cloudinary variables are empty, uploads are accepted but stored with an empty image URL. Add Cloudinary credentials for production image hosting.
- JWTs are stored in `localStorage`; the Axios interceptor clears them and redirects on `401` responses.
- Blog content is authored with React Quill and rendered as rich HTML.
