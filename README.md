# HNG Stage 0 - Dynamic Profile API

This project is a simple RESTful API built with Node.js and Express. It serves a single endpoint `/me` that returns a JSON object containing static personal information and two dynamic fields: the current UTC time and a random cat fact fetched from an external API.

This was created as part of the HNG Internship Stage 0 task.

---

## Features

-   **GET `/me` Endpoint**: Returns a structured JSON profile.
-   **Dynamic Data**: Provides the current UTC timestamp and a new cat fact on every request.
-   **External API Integration**: Fetches cat facts from `https://catfact.ninja/fact`.
-   **Error Handling**: Gracefully handles potential failures from the external API.
-   **Environment Variable Configuration**: Keeps personal data separate from the source code.

---

## API Endpoint Documentation

### GET `/me`

Returns the user's profile information.

-   **URL**: `/me`
-   **Method**: `GET`
-   **Success Response (200 OK)**:

```json
{
    "status": "success",
    "user": {
        "email": "your.email@example.com",
        "name": "Your Full Name",
        "stack": "Node.js/Express"
    },
    "fact": "Cats have over 20 muscles that control their ears."
}