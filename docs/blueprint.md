# **App Name**: PrimeBook

## Core Features:

- User Authentication & Authorization: Secure user login with JWT tokens, stored in localStorage, and automatically attached to API requests for authorized access to backend services.
- Interactive Dashboard: Provides a personalized greeting, displays key statistics like active rooms, total bookings, today’s meetings, and personal bookings, alongside an instant booking section.
- Room Listing & Detailed View: Showcases a browsable list of available meeting rooms in a grid, including details like room name, capacity, floor, features (with badges), and status.
- Guided Meeting Room Booking Flow: Allows users to select a room, date, view available 30-minute time slots (with booked slots disabled), and confirm their new booking through an intuitive interface.
- My Bookings Management: Enables users to view and manage their upcoming and past bookings, with filtering options for date, room, and booking status.
- Dynamic Theme Switching: Toggles between user-preferred light and dark UI themes with smooth transitions, persisting the selection in localStorage for a consistent experience.
- Robust API Integration & Feedback: Utilizes Axios for a reusable API client, including interceptors for token handling, and displays loading skeletons, empty states, and error toasts for seamless UX.

## Style Guidelines:

- The base palette incorporates user-defined dark mode (background: #0B0F1A, cards: #111827) and light mode (background: #F9FAFB, cards: #FFFFFF) colors, providing a solid foundation for dynamic theme switching.
- A deep, energetic blue (#3E6FEE) serves as the primary interactive and branding color, imparting a professional yet vibrant digital feel.
- A vibrant purple (#B770F7) acts as the accent color, utilized for interactive elements, highlights, and subtle 'blue glow' effects, aligning with a modern tech aesthetic.
- Text colors are designed for optimal readability across themes: #E5E7EB for dark mode backgrounds and #1F2937 for light mode backgrounds.
- All textual content, including headlines and body, will utilize 'Inter' (sans-serif) for its modern, neutral, and highly readable characteristics, perfect for a professional SaaS dashboard.
- Adopting a clean, geometric icon style, leveraging Material Design icons for their clarity, widespread recognizability, and seamless integration within the UI components.
- The application features a fixed left sidebar for primary navigation and user profile, complemented by a scrollable main content area optimized for data display and interaction on various screen sizes.
- Content is structured using rounded cards (with 16px+ border-radius), featuring soft shadows and subtle glassmorphism effects, all organized within responsive grid layouts following an 8px grid system for consistent spacing.
- Subtle hover, click, and micro-interactions on all interactive elements—such as buttons, cards, and navigation links—to provide immediate user feedback and enhance perceived responsiveness.
- Smooth and elegant visual transitions will be implemented for theme switching between light and dark modes, ensuring a seamless and visually pleasing user experience.