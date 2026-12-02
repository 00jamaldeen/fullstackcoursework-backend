# After School Activities Backend

An Express API backed by MongoDB. It serves lesson and teacher data, lesson images, orders, and enrolment totals.

## Requirements

- Node.js and npm
- A MongoDB database

## Configure

Create a `.env` file in this directory with your own MongoDB connection string:

```env
MONGODB_URI=<your MongoDB connection string>
DB_NAME=after_school
PORT=3000
```

`PORT` is optional; the server defaults to `3000`. Keep database credentials out of source control. For deployment, configure these variables in the hosting provider's environment settings.

## Install and run

From this directory:

```sh
npm install
npm run dev
```

`npm run dev` starts the server with nodemon. To start it without nodemon, use:

```sh
npm start
```

The root endpoint (`GET /`) returns a message indicating that the API is running.

## API routes

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/lessons` | List lessons |
| `GET` | `/lessons/search?q=<term>` | Search lesson topic, location, price, and spaces |
| `PUT` | `/lessons/:id` | Update a lesson |
| `GET` | `/teachers` | List teachers |
| `GET` | `/teachers/:id/lessons` | List lessons assigned to a teacher |
| `POST` | `/orders` | Save an order |
| `GET` | `/enrolment/:lessonid` | Get the enrolment count for a lesson |
| `GET` | `/images/:filename` | Retrieve a lesson image |

The order endpoint expects JSON in this shape:

```json
{
  "name": "Jane Smith",
  "phone": "07123456789",
  "items": [
    {
      "lessonId": "<lesson-id>",
      "quantity": 1,
      "priceAtPurchase": 25
    }
  ],
  "totalPrice": 25
}
```

The frontend currently uses `https://m01138451-after-school.onrender.com` as its API base URL. See the [frontend README](../frontend/README.md) to switch it to a local backend or update it for another deployment.
