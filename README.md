# Betterlife

Hospital Management System (Betterlife) — Java Spring backend + React frontend.

Quick start

- Backend (Maven):
  - Create a PostgreSQL database named `betterlife` (or set `SPRING_DATASOURCE_URL`).
  - Set `APP_JWT_SECRET` to a random value of at least 32 characters.
  - Set database credentials with `SPRING_DATASOURCE_USERNAME` and `SPRING_DATASOURCE_PASSWORD`.
  - Set `APP_ADMIN_REGISTER_SECRET` before registering the first admin. `GEMINI_API_KEY` is optional and enables the chatbot.
  - Build: `mvn clean package` in `Betterlife/backend-spring-1`
  - Run: `mvn spring-boot:run` or run the generated jar in `target/`. The backend listens on port `5000` by default.

- Frontend (Vite/React):
  - Install: `npm install` in `Betterlife/betterlife-react/betterlife-react`
  - Set `VITE_API_BASE_URL` to the backend API URL when it is not `http://localhost:5000/api`.
  - Run dev server: `npm run dev`

Notes

- This repository intentionally does not track build artifacts (`target/`, `node_modules/`).
- Backend configuration is in `Betterlife/backend-spring-1/src/main/resources/application.yml`; provide secrets and database credentials through environment variables, and do not commit them.
