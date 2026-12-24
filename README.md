Project Description
A REST API to manage product inventory using Node.js, Express.js, MongoDB and Mongoose.
Technologies Used
1 Node.js
2 Express.js
3 MongoDB
4 Mongoose
5 Postman
Database Details
1 Database Name: inventoryDB
2 Collection Name: products
Product Fields
1 name: String
2 category: String
3 price: Number
4 quantity: Number
Installation
Run npm install to install all dependencies.
Run Project
Run node server.js to start the server.

Server URL: http://localhost:3000
API Endpoints
1 POST /products - Create a product
2 GET /products - Get all products
3 PUT /products/:id - Update a product
4 DELETE /products/:id - Delete a product
Testing Results
1 POST: 201 Created
2 GET: 200 OK
3 PUT: 200 OK
4 DELETE: 200 OK
5 Invalid ID: 400 Bad Request
6 Non-existent ID: 404 Not Found
MongoDB Connection
mongodb://127.0.0.1:27017/inventoryDB
Author
Sakshi Sharma</WritingBlock>