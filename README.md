# Adventure Compliance Solutions

**HR For Heroes**

Adventure Compliance Solutions delivers scalable governance solutions for high-risk, low-oversight professions. By formalizing conduct, consequence, and escalation pathways, we reduce ambiguity during moments of crisis. Compliance is not optional, even in emergencies.

## Overview

This application provides a standardized incident reporting system for adventurers, mercenaries, heroes, and summoned entities operating across guilds, parties, dungeons, and planes of existence. All complaints are processed through our Automated Response Engine, which applies guild bylaws, arcane compliance manuals, inter-planar labor accords, and dungeon safety standards with consistent, professional rigor.

## Features

- **Incident Reporting**: File formal complaints against party members, NPCs, or deities through a structured intake form
- **Automated Processing**: Complaints are evaluated by our AI-powered Response Engine in accordance with established protocols
- **Severity Classification**: Incidents are categorized using industry-standard severity levels
- **Complaint Log**: Historical archive of all filed complaints for audit and compliance purposes
- **Escalation Pathways**: Each response includes proper next steps and review procedures per regulation

## Tech Stack

- **Framework**: Next.js 16 with React 19
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **UI Components**: Radix UI primitives with shadcn/ui
- **AI Integration**: Vercel AI SDK with OpenAI GPT-5-mini
- **State Management**: React hooks and localStorage
- **Validation**: Zod schemas
- **Package Manager**: pnpm 10.11.0

## Getting Started

### Prerequisites

Ensure you have the following installed:
- Node.js 20 or higher
- pnpm 10.11.0 or higher

### Installation

1. Clone the repository
2. Install dependencies:

```bash
pnpm install
```

3. Create a `.env` file in the root directory with your OpenAI API key:

```bash
OPENAI_API_KEY=your_api_key_here
```

### Development

Run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to access the application.

### Build

Create a production build:

```bash
pnpm build
```

### Start Production Server

```bash
pnpm start
```

### Lint

Run ESLint to check for code quality issues:

```bash
pnpm lint
```

## Project Structure

```
acs/
├── app/                          # Next.js app directory
│   ├── api/                     # API routes
│   │   └── process-complaint/   # Complaint processing endpoint
│   ├── complaint/               # Complaint processing page
│   ├── complaint-log/           # Complaint history page
│   └── layout.tsx               # Root layout
├── components/                   # Shared UI components
│   └── ui/                      # shadcn/ui components
├── consts/                       # Shared constants and schemas
│   └── schema.ts                # Zod validation schemas
├── lib/                          # Utility functions
├── modules/                      # Feature modules
│   ├── file-complaint/          # Complaint filing module
│   ├── process-complaint/       # Complaint processing module
│   └── complaint-log/           # Complaint history module
└── public/                       # Static assets
```

## How It Works

1. **Incident Filing**: Users complete the incident report form, providing:
   - Name and role
   - Offending party
   - Severity level
   - Incident description

2. **Automated Processing**: The complaint is submitted to the Automated Response Engine, which:
   - Evaluates the incident using established protocols
   - Generates a corporate-neutral response
   - Cites relevant policies and procedures
   - Proposes next steps and escalation paths

3. **Response Delivery**: Users receive a formal response acknowledging receipt and outlining procedures

4. **Archival**: Complaints are logged locally for compliance and audit purposes

## Response Engine

The Automated Response Engine maintains a polished, corporate-neutral tone while addressing fantasy-specific workplace incidents. All responses:

- Treat catastrophic events as routine workplace incidents
- Reference fantasy-specific bureaucratic structures
- Cite precise policy identifiers
- Propose procedural next steps
- Include escalation review paths
- Maintain professional detachment

## Configuration

### Environment Variables

- `OPENAI_API_KEY`: Required for AI-powered complaint processing

### Fonts

The application uses JetBrains Mono as the primary font family, with Geist Sans and Geist Mono as fallbacks.

## Deployment

The application can be deployed to any platform supporting Next.js applications. For Vercel deployment:

1. Connect your repository to Vercel
2. Configure the `OPENAI_API_KEY` environment variable
3. Deploy

Refer to the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for platform-specific instructions.

## License

This project is private and proprietary to Adventure Compliance Solutions.

---

*Compliance is not optional. Documentation is mandatory. Proper procedure ensures proper outcomes.*
