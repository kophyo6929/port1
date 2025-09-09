# Overview

This is a professional portfolio website for "THE WAY by TW", a Telegram bot development service. The site showcases custom Telegram bot development services, portfolio projects, and client testimonials. The developer specializes in creating bots for e-commerce, customer support, content management, and API integrations using Python (aiogram) and Node.js (Telegraf.js).

The application is built as a single-page application (SPA) with multiple HTML pages for different sections, using TypeScript for dynamic content management and CSS for neumorphic design styling.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Single-Page Application (SPA)**: Multiple HTML pages (index, about, services, portfolio, contact) with shared navigation and styling
- **TypeScript-driven Content Management**: Dynamic content loading from TypeScript modules rather than traditional CMS
- **Component-based Structure**: Modular approach with separate files for different content types (services, portfolio, testimonials, FAQ)
- **Responsive Design**: Mobile-first approach with hamburger navigation and theme switching
- **Client-side Routing**: Navigation handled through data attributes and JavaScript page switching

### Styling and UI Framework
- **Neumorphic Design System**: Custom CSS implementation using CSS custom properties for light/dark themes
- **Google Fonts Integration**: Poppins font family for consistent typography
- **Theme System**: Dark/light mode toggle with CSS custom properties for seamless switching
- **Animation Framework**: Intersection Observer API for scroll-based animations

### Build System and Development
- **Vite**: Modern build tool for development server and production bundling
- **TypeScript**: Type-safe development with ES2022 target and DOM types
- **Module System**: ES modules with TypeScript for content management
- **Development Server**: Hot module replacement with custom host/port configuration

### Content Management Strategy
- **Static Content Approach**: All content stored in TypeScript/JSON files rather than database
- **Structured Data Models**: Separate modules for services, portfolio, testimonials, FAQ, and contact information
- **Type Safety**: TypeScript interfaces ensure consistent data structures across components
- **Internationalization Ready**: Text content structure supports future i18n implementation

## External Dependencies

### Development Dependencies
- **Vite (^6.2.0)**: Build tool and development server for fast development and optimized production builds
- **TypeScript (~5.8.2)**: Type-safe JavaScript development with modern ES features
- **@types/node (^22.14.0)**: Node.js type definitions for TypeScript development

### External Services and APIs
- **Google Fonts**: Poppins font family loaded via CDN for consistent typography
- **Gemini AI Integration**: Import map configuration suggests integration with Google's Gemini AI service (though specific implementation not visible in current codebase)
- **Social Media Platforms**: Links to Telegram, Facebook, TikTok, YouTube, and Messenger for client communication

### Browser APIs
- **Intersection Observer API**: For scroll-based animations and element visibility detection
- **Local Storage**: For theme preference persistence
- **CSS Custom Properties**: For dynamic theming and neumorphic design system

### Notable Integrations
- **Telegram Bot Platform**: Core business focus with direct links to live bots in portfolio
- **Payment Gateways**: Services mention Stripe integration for e-commerce bots
- **External APIs**: Portfolio demonstrates integration capabilities with Google Sheets, CRMs, and custom APIs