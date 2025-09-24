# WhatsApp AI Assistant Platform

## Overview
This project is a B2B SaaS platform offering AI-powered WhatsApp business automation. It provides an AI secretary service capable of handling customer conversations, scheduling meetings, managing leads, and processing payments via the WhatsApp Business API. The platform is a full-stack web application using React, Express, and PostgreSQL with Drizzle ORM.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### UI/UX Decisions
- **Framework**: React 18 with TypeScript and Vite
- **UI Components**: Shadcn/ui (Radix UI primitives)
- **Styling**: Tailwind CSS with custom design tokens and dark mode
- **State Management**: TanStack React Query for server state
- **Routing**: Wouter for client-side routing
- **Forms**: React Hook Form with Zod validation

### Technical Implementations
- **Backend**: Node.js with Express.js
- **Database**: PostgreSQL with Drizzle ORM
- **API Design**: RESTful API with JSON responses
- **File Structure**: Modular with separate storage and business logic layers
- **Authentication**: Express sessions with PostgreSQL session store, username/password auth
- **AI Integration**: OpenAI GPT-5 for conversational AI, sentiment analysis, lead scoring
- **Chat Features**: Persistent chat sessions with message history

### System Design Choices
- **Data Storage**: PostgreSQL hosted on Neon Database, managed with Drizzle ORM and Drizzle Kit for migrations.
- **Schema**: Normalized tables for users, leads, chat sessions, demos, and subscriptions.
- **Payment Integration**: Stripe for customer and subscription management.

## External Dependencies

### Third-Party Services
- **Database**: Neon Database (PostgreSQL hosting)
- **AI Services**: OpenAI API (GPT-5)
- **Payment Processing**: Stripe
- **Email Services**: SendGrid
- **WhatsApp Integration**: WhatsApp Business API

### Development Tools
- **Build System**: Vite
- **Styling**: PostCSS with Tailwind CSS
- **Database Management**: Drizzle Kit