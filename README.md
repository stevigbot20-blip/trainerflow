# TrainerFlow

A modern client management and training platform for personal trainers and fitness professionals.

## Features

- **Dashboard** - Overview of key metrics and recent activity
- **Calendar** - Schedule and manage sessions
- **Clients** - Manage client information and profiles
- **Progress** - Track and visualize client progress
- **Messaging** - Direct messaging with clients

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Lucide React icons
- React hooks for state management

## Getting Started

```bash
# Install dependencies
npm install

# Run the development server
npm run dev

# Open http://localhost:3000 in your browser
```

## Configuration

The project uses a dark gradient theme with teal accents:
- Background: `#1a1f2e` to `#2d3748`
- Primary color: `#4fd1c7` (teal)

## Project Structure

```
src/
├── app/
│   ├── api/          # API routes
│   ├── dashboard/    # Dashboard page
│   ├── calendar/     # Calendar page
│   ├── clients/      # Clients page
│   ├── progress/     # Progress tracking page
│   └── messaging/    # Messaging page
├── components/       # Reusable UI components
│   ├── layout/       # Layout components (sidebar, etc.)
│   ├── dashboard/    # Dashboard-specific components
│   ├── calendar/     # Calendar components
│   ├── clients/      # Client management components
│   ├── progress/     # Progress tracking components
│   └── messaging/    # Messaging components
├── lib/              # Utility functions and hooks
│   ├── hooks/        # Custom React hooks
│   └── utils/        # Utility functions
└── types/            # TypeScript type definitions
```

## localStorage Data

The app uses localStorage for mock data persistence:
- `trainerflow_clients` - Client data
- `trainerflow_sessions` - Session data
- `trainerflow_messages` - Message data

## Customization

Modify `tailwind.config.js` to change colors, spacing, or add custom utilities.

## License

MIT
