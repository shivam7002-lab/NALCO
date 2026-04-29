# NEXUS — FastAPI Login System

A cyberpunk-themed login system with FastAPI backend and SQLite database.

## Project Structure

```
app/
├── main.py           # FastAPI routes
├── database.py       # SQLAlchemy + SQLite setup
├── models.py         # User model
├── auth.py           # Password hashing & authentication
├── requirements.txt  # Python dependencies
├── templates/
│   ├── login.html    # Login page
│   ├── register.html # Registration page
│   └── dashboard.html# Post-login "Destination" page
└── static/           # Static assets folder
```

## Setup & Run

### 1. Install dependencies
```bash
pip install -r requirements.txt
```

### 2. Run the server
```bash
uvicorn main:app --reload
```

### 3. Open in browser
```
http://localhost:8000
```

## Features

- **SQLite database** — stores users persistently via SQLAlchemy
- **Bcrypt password hashing** — passwords are never stored in plain text
- **Register** — create new accounts at `/register`
- **Login** — authenticate at `/login`
- **Dashboard** — cyberpunk "You have arrived" page with live clock & session stats
- **Logout** — clears session cookie at `/logout`
- **Cookie-based sessions** — simple `httponly` cookie auth

## Routes

| Route       | Method   | Description          |
|-------------|----------|----------------------|
| `/`         | GET      | Redirects to `/login`|
| `/login`    | GET/POST | Login page           |
| `/register` | GET/POST | Registration page    |
| `/dashboard`| GET      | Protected dashboard  |
| `/logout`   | GET      | Clears session       |

## Security Note
This is a demo app. For production, use JWT tokens, HTTPS, and add rate limiting.
