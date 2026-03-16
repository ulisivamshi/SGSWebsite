# Stubborn Gaming Studios Website - Product Requirements Document

## Original Problem Statement
Create a modern responsive website for a mobile game development studio called Stubborn Gaming Studios. The studio is based in India and develops high-quality mobile games for Android and iOS. The website should have a clean, gamified, modern aesthetic inspired by casual mobile games with a dark background and vibrant accent colors (purple, neon blue, electric pink).

## User Personas
- **Game Publishers/Partners**: Looking for reliable game development services
- **Potential Clients**: Companies or individuals seeking game development expertise
- **Players**: Users interested in discovering and playing the studio's games
- **Investors**: Parties interested in the studio's portfolio and capabilities

## Core Requirements (Static)

### Design Requirements
- Dark theme with purple, neon blue, and electric pink accents
- Gamified, playful, interactive design
- Responsive (desktop + mobile)
- Smooth animations and hover effects
- Glass-morphism effects with rounded cards
- Professional studio identity

### Required Sections
1. Hero/Landing Section with tagline and CTA
2. About the Studio section
3. Games Portfolio with download stats and store links
4. Services section (6 services)
5. Studio Vision section
6. Contact form with email functionality
7. Footer with navigation and social links

### Technical Requirements
- React frontend with React Router
- Shadcn UI components
- Lucide React icons (no emoji)
- FastAPI backend
- MongoDB database
- Email integration for contact form

## What's Been Implemented ✓

### Date: December 2025

#### Frontend (Completed)
- ✅ Header with smooth scroll navigation and mobile menu
- ✅ Hero section with animated floating game elements (coins, stars, trophy)
- ✅ Stats section (Games Published, Downloads, Active Players, Countries)
- ✅ About section with three feature cards (Innovation, Creativity, Player Focus)
- ✅ Games portfolio section with:
  - Food Crash (featured game) - 500K+ downloads, 4.5 rating
  - Download stats display
  - Platform badges (Android/iOS)
  - Play Store and App Store links
  - Coming Soon game placeholders
- ✅ Services section with 6 service cards and icons
- ✅ Vision section with mission statement
- ✅ Contact section with form (Name, Email, Message)
- ✅ Footer with navigation, social media placeholders
- ✅ Responsive design (mobile + desktop)
- ✅ Custom animations (fade-in, fade-in-up, floating elements)
- ✅ Smooth scrolling between sections
- ✅ Custom scrollbar styling
- ✅ Toast notifications (Sonner)

#### Mock Data Structure
Location: `/app/frontend/src/data/mock.js`
- Studio information
- Games array with download stats, ratings, platforms, store links
- Services array (6 services)
- Social links (Twitter, LinkedIn, Instagram, Discord)
- Navigation links

#### Design Implementation
- Dark background (gray-900, gray-800, gray-950)
- Gradient accents (purple-400 to pink-400, purple-500 to pink-500)
- Glass-morphism cards with backdrop-blur
- Glowing buttons with shadow effects
- Lucide React icons throughout (no emoji)
- Hover animations on all interactive elements
- Proper spacing and alignment

## Prioritized Backlog

### P0 - Backend Development (Next Phase)

#### Contact Form Email Integration
- **Endpoint**: `POST /api/contact`
- **Functionality**: Send contact form submissions to contact@stubborngamingstudios.com
- **Email Service**: Need to integrate email service (SendGrid, AWS SES, or SMTP)
- **Request Body**:
  ```json
  {
    "name": "string",
    "email": "string",
    "message": "string"
  }
  ```
- **Response**: Success/error message
- **Storage**: Save submissions to MongoDB for record-keeping

#### MongoDB Models Needed
1. **ContactSubmission**
   - id (auto-generated)
   - name (string)
   - email (string)
   - message (string)
   - submitted_at (timestamp)
   - status (string: "new", "responded", "archived")

#### API Contracts

**POST /api/contact**
- Request: `{ name, email, message }`
- Response: `{ success: boolean, message: string, id: string }`
- Actions:
  1. Validate input fields
  2. Store in MongoDB
  3. Send email to contact@stubborngamingstudios.com
  4. Return success response

### P1 - Future Enhancements
- Game detail pages for each published game
- Admin dashboard to view contact submissions
- Newsletter signup functionality
- Blog section for game updates and studio news
- Career/jobs section
- Press kit download section

### P2 - Nice-to-Have Features
- Interactive game demos or trailers
- Player testimonials section
- Behind-the-scenes content
- Analytics integration (Google Analytics)
- SEO optimization
- Multi-language support

## Next Tasks
1. **Choose Email Service**: Decide on email provider (SendGrid recommended)
2. **Backend Implementation**:
   - Create ContactSubmission model
   - Implement /api/contact endpoint
   - Integrate email service
   - Add error handling and validation
3. **Frontend Integration**:
   - Connect contact form to backend API
   - Update toast notifications for success/error states
   - Add loading states during submission
4. **Testing**: Full end-to-end testing of contact form flow
5. **Content Updates**: Replace placeholder social media links when URLs are provided

## Notes
- Contact form currently shows mock toast message
- Social media links are placeholders (#)
- Game store links are placeholders (#)
- All game icons/images are placeholders (Smartphone icon)
- Email service provider needs to be selected before backend implementation
