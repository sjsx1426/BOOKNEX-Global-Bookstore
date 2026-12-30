# API example: accounts

Register with `POST /api/v1/auth/register` and this body:

```json
{ "firstName": "Asha", "lastName": "Kumar", "email": "asha@example.com", "password": "password123" }
```

The reply contains `user` and `token`.
