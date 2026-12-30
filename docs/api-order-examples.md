# API example: orders

`POST /api/v1/orders` with a token and this body:

```json
{ "items": [{ "slug": "dune", "quantity": 1 }], "address": { "name": "Asha", "line1": "1 Main Road", "city": "Chennai", "postalCode": "600001", "country": "IN" }, "payment": { "method": "UPI", "upiId": "asha@bank" } }
```
