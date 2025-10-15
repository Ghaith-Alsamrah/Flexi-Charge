# FlexiCharge MyPages - Web User Portal

## Overview

Brief description of what this repo does and why it exists.
FlexiCharge MyPages is the user-facing web portal for the FlexiCharge electric vehicle charging network. This React-based application enables users to manage their accounts, find and book charging stations, initiate charging sessions, make payments, and view their charging history. The portal provides an intuitive interface for all aspects of the EV charging experience, from station discovery through Google Maps integration to real-time charging session management.

---

## Technical Info

System information, what is needed for it to work and how to run.

- Language: TypeScript
- Frameworks/Libraries:
  - Web: React 19.1.1, TypeScript 5.8.3, Bootstrap 5.3.8, React Router Dom 7.9.1
  - Build Tools: Vite 7.1.2, SWC
  - Testing: Jest 30.1.3, Vitest 2.1.9, React Testing Library 16.3.0
  - Maps: Google Maps JavaScript API, Google Maps Marker Clusterer
- Key Dependencies:
  - Backend API: FlexiCharge HTTP API (http://13.60.242.161:3000/)
  - Authentication: JWT token-based auth with bcryptjs
  - State Management: React Context API
  - Maps Integration: Google Maps API with advanced markers
  - HTTP Client: Fetch API with custom hooks
  - Testing: MSW (Mock Service Worker) for API mocking

---

## Getting Started

### Prerequisites

- Install Node.js (>=20 <23 || >=24)
- Install npm (>=10)
- Google Maps API key (for map functionality)

### Run Locally

```bash
# commands to build/run (examples below)
# Install dependencies
npm install

# Development server with tests
npm run dev

# Run tests only
npm run test

# Build for production
npm run build

# Preview production build
npm run preview

# Development dependencies (if needed separately)
npm install -D ts-node typescript
npm install --save-dev @testing-library/user-event
npm install --save-dev identity-obj-proxy  # For CSS modules in tests
npm install --save-dev whatwg-fetch       # For fetch polyfill in tests
npm install @types/google.maps
npm install @googlemaps/js-api-loader
npm install @googlemaps/markerclusterer
npm install bcryptjs
