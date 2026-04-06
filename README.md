# Next.js 15 + Auth.js v5 + Neon Todo App

> A high-performance, secure full-stack application built with the latest Next.js 15 App Router, Auth.js v5, and Neon Postgres. This project demonstrates a production-ready implementation of Magic Link authentication and social OAuth, integrated with a scalable serverless database.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Authentication | Auth.js v5 (Beta) |
| Database | Neon (Serverless Postgres) |
| ORM | Prisma |
| Email Service | Resend (Custom API Implementation) |
| Styling | Tailwind CSS |

---

## Key Features & Engineering Decisions

### Custom Resend Provider
A custom `sendVerificationRequest` was implemented using the Resend SDK via HTTPS API — a deliberate architectural choice for two reasons:

1. **Eliminate Vulnerabilities** — Bypasses legacy SMTP/Nodemailer security risks (DoS and command injection) found in older dependencies.
2. **Edge Compatibility** — Ensures the auth flow is fully compatible with the Next.js Edge runtime and Middleware.

### Account Linking
`allowDangerousEmailAccountLinking` is enabled for Google and GitHub, providing a seamless UX where a user can sign in via Magic Link or OAuth using the same email and still land in the same account profile.

### Modern Transitions
Leverages React's `useTransition` hook for the authentication flow, delivering a smooth, non-blocking user experience during API calls.

### Type Safety
100% TypeScript implementation with a custom-generated Prisma client.

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Mahaer/todowithauth
cd todowithauth
```

### 2. Install dependencies

```bash
npm install --legacy-peer-deps
```

### 3. Environment Setup

Create a `.env.local` file in the root directory:

```env
BETTER_AUTH_SECRET=your_generated_secret_here
AUTH_GITHUB_ID=your_github_client_id_here
AUTH_GITHUB_SECRET=your_github_client_secret_here
AUTH_GOOGLE_ID=your_google_client_id_here
AUTH_GOOGLE_SECRET=your_google_client_secret_here
AUTH_URL=your_url_here/api/auth
DATABASE_URL=your_database_connection_string_here
EMAIL_SERVER_USER=your_email_server_user_here
EMAIL_SERVER_PASSWORD=your_email_server_password_here
EMAIL_SERVER_HOST=your_email_server_host_here
EMAIL_SERVER_PORT=your_email_server_port_here
EMAIL_FROM=your_email_from_address_here
```

### 4. Database Initialization

```bash
npx prisma db push
npx prisma generate
```

### 5. Run the App

```bash
npm run dev
```


## 📝 License

[MIT](LICENSE)
