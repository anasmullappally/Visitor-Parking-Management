# API Testing with CURL

Replace `{{TOKEN}}` with the JWT token received from the login endpoint.

### 1. User Signup
```bash
curl -X POST http://localhost:3000/api/auth/signup \
-H "Content-Type: application/json" \
-d '{
  "email": "user@example.com",
  "password": "Password123"
}'
```

### 2. User Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
-H "Content-Type: application/json" \
-d '{
  "email": "user@example.com",
  "password": "Password123"
}'
```

### 3. Create Visitor
```bash
curl -X POST http://localhost:3000/api/visitors \
-H "Authorization: Bearer {{TOKEN}}" \
-H "Content-Type: application/json" \
-d '{
  "plateNumber": "KA-01-MJ-5678",
  "visitDate": "2023-10-27",
  "entryTime": "2023-10-27T10:00:00Z",
  "entryGate": "Gate 1",
  "visitorName": "John Snow",
  "mobileNumber": "9988776655",
  "purposeOfVisit": "Delivery"
}'
```

### 4. List Visitors (with filter)
```bash
curl -G http://localhost:3000/api/visitors \
-H "Authorization: Bearer {{TOKEN}}" \
-d "plateNumber=KA-01-MJ-5678"
```

### 5. Mark Exit
```bash
curl -X PUT http://localhost:3000/api/visitors/1/exit \
-H "Authorization: Bearer {{TOKEN}}" \
-H "Content-Type: application/json" \
-d '{
  "exitTime": "2023-10-27T12:00:00Z",
  "exitGate": "Gate 2"
}'
```

### 6. Delete Visitor
```bash
curl -X DELETE http://localhost:3000/api/visitors/1 \
-H "Authorization: Bearer {{TOKEN}}"
```

### 7. Export Records (Browser Friendly)
```bash
# Just open in browser:
# http://localhost:3000/api/visitors/export?format=excel&token={{TOKEN}}
```
