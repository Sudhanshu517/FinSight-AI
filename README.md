# FinSight AI
### Intelligent Personal Finance Platform

FinSight AI is a full-stack, AI-powered personal finance platform that helps users track income and expenses, analyze spending behavior, and receive actionable financial insights through intelligent automation and interactive analytics.

---

## 🚀 Features

- Multi-account income and expense tracking with smart categorization  
- AI-powered receipt scanning and automatic data extraction  
- Budget management with recurring transactions and real-time alerts  
- Interactive dashboards for spending trends and financial health analysis  
- AI-generated monthly financial reports delivered via email  
- Multi-currency support with unified analytics  
- Secure authentication and role-based access control  

---

## 🛠️ Tech Stack

**Frontend**
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui

**Backend**
- Next.js API Routes
- Prisma ORM
- PostgreSQL

**AI & Automation**
- Gemini AI (expense categorization and insights generation)
- AI-powered receipt processing
- Background jobs for scheduled reports

**Tools**
- Git & GitHub
- Email services
- Data visualization libraries

---

## 🧠 AI Capabilities

- Automatic expense categorization  
- Receipt OCR and structured data extraction  
- Spending pattern analysis and anomaly detection  
- Personalized budgeting insights and recommendations  
- Monthly AI-generated financial summaries  

---

## 📊 System Flow

1. Users securely add accounts and transactions  
2. Transactions are categorized using AI  
3. Data is stored and indexed for efficient querying  
4. Analytics dashboards visualize financial trends  
5. Background jobs generate and email monthly AI insights  

---

## 📂 Project Structure

```
├── app/                  # Next.js App Router: pages, layouts, API routes
│   ├── (auth)/           # Authentication routes (sign-in, sign-up)
│   ├── (dashboard)/      # Main application routes
│   ├── api/              # API routes
│   └── layout.tsx        # Root layout
├── components/           # Reusable UI components
│   ├── ui/               # shadcn/ui components
│   └── shared/           # Custom shared components
├── lib/                  # Utility functions, Prisma client, helpers
│   ├── db.ts             # Database connection (Prisma client)
│   ├── utils.ts          # General utility functions
│   └── actions.ts        # Server actions
├── public/               # Static assets (images, fonts)
├── styles/               # Global styles
├── types/                # TypeScript type definitions
├── config/               # Application configuration
├── prisma/               # Prisma schema and migrations
│   └── schema.prisma
├── .env.example          # Example environment variables
├── next.config.js        # Next.js configuration
├── package.json          # Project dependencies and scripts
├── tsconfig.json         # TypeScript configuration
└── README.md             # Project documentation
```

---

## ⚙️ Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- PostgreSQL database

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/finsight-ai.git
    cd finsight-ai
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the root directory and populate it with your environment variables. You can use `.env.example` as a template.

    ```
    DATABASE_URL="postgresql://user:password@host:port/database"
    DIRECT_URL="postgresql://user:password@host:port/database" # Often same as DATABASE_URL for Prisma
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
    CLERK_SECRET_KEY="sk_test_..."
    NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
    NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
    NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/onboarding
    NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/onboarding
    GEMINI_API_KEY="your_gemini_api_key"
    RESEND_API_KEY="re_..."
    ARCJET_KEY="arcjet_..."
    ```

4.  **Set up the database:**
    Run Prisma migrations to create the database schema.

    ```bash
    npx prisma migrate dev --name init
    ```

5.  **Start the development server:**
    ```bash
    npm run dev
    # or
    yarn dev
    ```

    Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

---

## 🚀 Deployment

This project can be easily deployed to Vercel, Netlify, or other platforms that support Next.js applications. Ensure all environment variables are configured in your deployment platform.

---

## 🤝 Contributing

We welcome contributions! Please feel free to submit issues or pull requests.

---

## 📄 License

This project is licensed under the MIT License.



