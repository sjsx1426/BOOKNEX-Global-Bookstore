# BOOKNEX API

Base path: `/api/v1`. Data is held in memory and resets when the server restarts.
Authenticated routes need `Authorization: Bearer <token>`.

| Method | Path | Access |
| --- | --- | --- |
| `GET` | `/health` | Public |
| `GET` | `/books` (`search`, `category`, `sort`, `min`, `max`) | Public |
| `GET` | `/books/categories`, `/books/featured`, `/books/:slug` | Public |
| `POST` | `/auth/register`, `/auth/login`, `/auth/admin/login` | Public |
| `GET` | `/auth/me` | Signed in |
| `GET`, `PUT` | `/cart`, `/wishlist` | Signed in |
| `GET`, `POST` | `/orders` | Signed in |
| `GET` | `/admin/dashboard`, `/admin/books` | Administrator |

## Rules

- Cart quantities are whole numbers from 1 to 10.
- Orders need at least one item, a complete address and a UPI ID. Payment is a demo.
- The administrator is created from `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
- `JWT_SECRET` is required when `NODE_ENV=production`.
