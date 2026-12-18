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

## Deploy with Render and Vercel

1. Push this repository to GitHub.
2. On Render, create a PostgreSQL database and a Docker web service in the same region. For the web service, use root directory `Betterlife/backend-spring-1` and Dockerfile path `Dockerfile`.
3. Add these Render environment variables:
   - `SPRING_DATASOURCE_URL`: `jdbc:postgresql://<internal-host>:5432/<database>`
   - `SPRING_DATASOURCE_USERNAME` and `SPRING_DATASOURCE_PASSWORD`: from the Render database
   - `APP_JWT_SECRET`: a randomly generated secret with at least 32 characters
   - `APP_ADMIN_REGISTER_SECRET`: a separate random secret for creating the first admin
   - `GEMINI_API_KEY`: optional; enables the chatbot
4. Deploy the Render service and confirm its `/` health URL responds.
5. On Vercel, import the same GitHub repository and set the root directory to `Betterlife/betterlife-react/betterlife-react`. Set `VITE_API_BASE_URL` to `https://<render-service>.onrender.com/api`, then deploy.
6. Copy the Vercel production URL into Render as `APP_CORS_ALLOWED_ORIGINS`, then redeploy the backend.
7. Register the first admin with `POST https://<render-service>.onrender.com/api/auth/register-admin`, passing `name`, `email`, `password`, and the `APP_ADMIN_REGISTER_SECRET` as `adminSecret`. Keep the secret out of source control.
