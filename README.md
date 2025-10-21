# Peak Frontend

A comprehensive React frontend application built with TypeScript, Tailwind CSS, and Axios that interfaces with the Peak Backend API.

## Features

- **Authentication System**: Login/logout with JWT token management
- **Dashboard**: Overview with statistics and quick actions
- **Entity Management**: Full CRUD operations for:
  - Chapters
  - Wings
  - Teams
  - Programs
  - Members
- **Member Registration**: Public registration flow with M-Pesa payment integration
- **Responsive Design**: Mobile-friendly interface using Tailwind CSS
- **Error Handling**: Centralized error management
- **Modular Architecture**: Component-based structure with separation of concerns

## Tech Stack

- **React 19** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **Axios** for API communication
- **React Router DOM** for navigation
- **Context API** for state management

## Project Structure

```
src/
├── assets/           # Static assets (logo, images)
├── components/       # Reusable UI components
├── context/          # React context providers
├── hooks/           # Custom React hooks
├── pages/           # Page components
├── services/        # API service layers
├── types/           # TypeScript type definitions
└── utils/           # Utility functions
```

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_MAIL_HOST=smtp.gmail.com
VITE_MAIL_PORT=587
VITE_MAIL_USERNAME=your-email@gmail.com
VITE_MAIL_FROM_NAME=Peak
```

## Installation & Setup

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## API Integration

The frontend integrates with all Peak Backend API endpoints:

- **Authentication**: `/login`, `/logout`, `/me`
- **Chapters**: Full CRUD operations
- **Wings**: Full CRUD operations
- **Teams**: Full CRUD operations
- **Programs**: Full CRUD operations with date fields
- **Members**: Invitation and assignment functionality
- **Public Registration**: Token-based member registration with payment

## Key Components

### Authentication
- JWT token management with automatic refresh
- Protected routes with authentication guards
- User context for global state management

### Data Management
- Centralized API services for each entity
- Error handling with user-friendly messages
- Loading states and optimistic updates

### Member Registration
- Public registration flow accessible via `/register/:token`
- M-Pesa payment integration
- Multi-step form with validation

## Styling

Uses Tailwind CSS for:
- Responsive design
- Consistent color scheme
- Modern UI components
- Hover and focus states
- Loading animations

## Error Handling

Centralized error handling system:
- API error interception
- User-friendly error messages
- Console logging for debugging
- Automatic token refresh on 401 errors

## Development

The application follows React best practices:
- Functional components with hooks
- TypeScript for type safety
- Modular service architecture
- Separation of concerns
- Reusable components

## Deployment

Build the application for production:
```bash
npm run build
```

The `dist` folder contains the production-ready files that can be deployed to any static hosting service.