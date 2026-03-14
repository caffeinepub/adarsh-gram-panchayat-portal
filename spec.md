# Adarsh Gram Panchayat Portal

## Current State
New project — no existing code.

## Requested Changes (Diff)

### Add
- Full single-page React website mimicking an official Indian Gram Panchayat government portal
- All 14 sections listed below with dummy data
- AI Chatbot floating UI (frontend simulation only)
- Animated counters for development dashboard
- Mobile-responsive layout throughout

### Modify
N/A

### Remove
N/A

## Implementation Plan

1. **Top Government Banner** — Saffron/orange strip with "Welcome to Smart Digital Gram Panchayat Portal" + Indian flag colors accent
2. **Header/Navbar** — Logo "Adarsh Gram Panchayat", full nav menu (Home, About Village, Panchayat Members, Citizen Services, Government Schemes, News & Announcements, Village Development, Gallery, Contact), sticky on scroll, hamburger on mobile
3. **Hero Section** — Full-width banner with village imagery, headline "Empowering Villages Through Digital Governance", two CTA buttons (View Services, Register Complaint), image slideshow/carousel of 4 village scenes
4. **About Village Section** — Two-column: left text with village stats (Name, Population, District, State) + description; right image
5. **Panchayat Members Section** — Card grid: Sarpanch, Deputy Sarpanch, Gram Sevak + 4 Members; each card has avatar image, name, designation, contact icon
6. **Citizen Services Section** — 6 service cards with FontAwesome icons, description, "Apply Now" button
7. **Online Complaint System** — Form with Name, Mobile, Issue Type dropdown, photo upload button, submit; show dummy success message on submit
8. **Government Schemes Section** — 4 scheme cards with icons, description, "View Details" button
9. **Village Development Dashboard** — 4 stat cards with animated number counters (Total Projects 24, Completed 18, Running 6, Funds ₹1.2 Crore)
10. **Smart Village Map** — Placeholder map image with overlay markers for School, Hospital, Anganwadi, Water Tank, Market
11. **News & Announcements** — Horizontally scrollable or auto-scrolling cards with 4 announcements
12. **Gallery Section** — Masonry/grid layout with 6 dummy village images
13. **AI Chatbot UI** — Floating button bottom-right, opens chat panel, simulated conversation messages
14. **Emergency Contacts Section** — 4 cards (Police, Ambulance, Fire, GP Office) with icon and dummy phone number
15. **Footer** — Address, email, quick links, government portal links, social media icons

### Design
- Primary: saffron/orange (#FF6B00 / #FF9933)
- Secondary: green (#138808)
- Accent: navy/blue for buttons
- Background: white and light grey (#F5F5F5)
- FontAwesome icons via CDN
- Smooth scroll behavior
- Hover lift animations on cards
- Responsive breakpoints: mobile, tablet, desktop
