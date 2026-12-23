# BOOKNEX API Foundation

| Method | Path | Status |
| --- | --- | --- |
| `GET` | `/api/v1/health` | Implemented |
| `GET` | `/api/v1/books` | Reserved for Phase 2 |
| `GET` | `/api/v1/categories` | Reserved for Phase 2 |
| `POST` | `/api/v1/auth/register` | Reserved for authentication phase |
| `POST` | `/api/v1/auth/login` | Reserved for authentication phase |
| `GET` | `/api/v1/cart` | Reserved for commerce phase |
| `GET` | `/api/v1/wishlist` | Reserved for commerce phase |

The foundation currently exposes no database-backed or fake authentication
behavior. Unknown API paths return a structured JSON 404 response.
