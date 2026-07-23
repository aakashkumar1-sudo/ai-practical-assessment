# Database setup notes

The application uses MongoDB through Mongoose. Set a `MONGO_URI` environment variable for your database and use it in `backend/server.js`; do not commit production credentials. MongoDB persists ticket documents independently of Node/React process restarts.
