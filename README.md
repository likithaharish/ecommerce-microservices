# 🛒 E-commerce Microservices (Work in Progress)

This is an ongoing backend project where I’m building an e-commerce system using a microservices architecture. The idea behind this project is to break the system into small independent services so that each service can work separately and the whole system becomes more scalable and easy to manage. Right now, I’m mainly focusing on backend development, and the frontend part is planned for later.

🚧 The project is still under development. The core services are working, and I’m continuously improving features, structure, and performance.

The system is divided into three main services:

📦 Product Service (Port: 4001) handles product operations like adding new products and fetching all products, with data stored in MongoDB.

📑 Order Service (Port: 4002) manages orders including create, update, delete, and fetch operations. It uses MongoDB for storage and Redis for caching to improve performance.

💳 Payment Service (Port: 4003) is a simulated payment system that processes mock payments, generates unique transaction IDs, and returns payment status like success or failed.

🛠️ Tech stack used in this project includes Node.js, Express.js, MongoDB (Mongoose), Redis for caching, UUID for unique IDs, and dotenv for environment configuration.

To run the project, first clone the repository using:
git clone https://github.com/likithaharish/ecommerce-microservices.git
then move into the folder:
cd ecommerce-microservices

After that, install dependencies in each service folder:
cd product-service && npm install
cd ../order-service && npm install
cd ../payment-service && npm install

Next, create a .env file inside each service with:
MONGO_URI=your_mongodb_connection_string
PORT=your_port_number

Finally, start each service using:
node server.js

The API endpoints are:

Product Service → GET /products (fetch all products), POST /products (add product)

Order Service → POST /orders (create order), GET /orders/:id (get order with caching), PUT /orders/:id (update order), DELETE /orders/:id (delete order)

Payment Service → GET /payments (fetch payments), POST /payments (simulate payment)

This project helped me understand how microservices are designed in real-world applications, how services can work independently, how Redis caching improves performance, and how backend systems are structured in scalable architectures.

In the future, I plan to add a React frontend, implement an API Gateway, add JWT authentication, dockerize the services, and improve communication between services.

I’m Likitha H, a CSE (AI & ML) student currently learning backend development by building real-world projects. I’m open to internships and learning opportunities.