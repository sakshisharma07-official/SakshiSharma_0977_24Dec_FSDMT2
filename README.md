# Product Inventory Management API

## Project Description
A REST API for managing product inventory using Node.js, Express.js, MongoDB and Mongoose.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose

## Database Details
- Database: inventoryDB
- Collection: products

## Installation
Run the following command:

```bash
npm install
```

## Run Project

```bash
node server.js
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /products | Add a new product |
| GET | /products | Get all products |
| PUT | /products/:id | Update a product |
| DELETE | /products/:id | Delete a product |

## Server URL
http://localhost:3000

## Database Connection
mongodb://127.0.0.1:27017/inventoryDB