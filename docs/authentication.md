# Authentication

Passwords are hashed with bcrypt (cost 12). Sign-in returns a JWT that lasts 7 days, sent as `Authorization: Bearer <token>`. Public registration always creates a customer.
