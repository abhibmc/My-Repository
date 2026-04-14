# ABS Meditech - Product Requirements Document (PRD)

## Project Overview
**Project Name:** ABS Meditech Platform  
**Type:** Full-Stack Service Management & E-commerce Platform  
**Domain:** www.absmeditech.in  
**Contact:** abs.meditech2021@gmail.com | 8810361693  
**Started:** April 14, 2024  

## Business Context
ABS Meditech is a leading ophthalmic equipment service provider with 15+ years of experience, specializing in repair, maintenance, and refurbishment of equipment from major brands (Zeiss, Nidek, Topcon, Biomedix, J&J, Alcon).

## User Personas

### Primary Users
1. **Eye Care Professionals (Doctors/Hospital Admins)**
   - Need: Equipment service requests, track repair status, purchase refurbished equipment
   - Pain Points: Equipment downtime, costly repairs, long turnaround times
   
2. **ABS Meditech Admin Team**
   - Need: Manage service requests, update equipment inventory, track customer communications
   - Pain Points: Manual tracking, inefficient request management

## Core Requirements

### Phase 1: Frontend Implementation (COMPLETED - April 14, 2024)
**Status:** ✅ Completed with Mock Data

#### Pages Implemented:
1. **Home Page** (`/`)
   - Hero section with CTA buttons (Request Service, WhatsApp)
   - Stats showcase (15+ years, 500+ clients, 24hr support)
   - Why Choose Us section (4 feature cards)
   - Services overview (6 service categories)
   - Team profiles (3 engineers)
   - Customer testimonials (4 reviews)
   - CTA section with contact options

2. **Services Page** (`/services`)
   - Service catalog with search and brand filter
   - Accordion-based equipment lists for each brand
   - Detailed service offerings section
   - Responsive grid layout

3. **Equipment Store** (`/equipment`)
   - Refurbished equipment catalog (6 items with mock data)
   - Search and filter (by brand, category)
   - Equipment cards with pricing, warranty info
   - Modal for detailed view
   - "Add to Inquiry" functionality
   - Stock status indicators

4. **Service Request Form** (`/request-service`)
   - Multi-section form (Contact Info, Equipment Details, Issue Description)
   - Brand and equipment type selectors
   - Priority level selection
   - Preferred service date picker
   - Form validation
   - Local storage persistence

5. **Authentication Pages** (`/login`)
   - Tab-based Login/Register interface
   - Password visibility toggle
   - Remember me functionality
   - Demo credentials display

6. **User Dashboard** (`/dashboard`)
   - Service request statistics (Total, Pending, In Progress, Completed)
   - Request table with status badges
   - New request CTA
   - Logout functionality

7. **About Page** (`/about`)
   - Company story
   - Mission & vision
   - Core values
   - Team profiles
   - Company statistics

8. **Blog Page** (`/blog`)
   - Blog post grid (3 mock articles)
   - Category badges
   - Popular topics section

9. **Contact Page** (`/contact`)
   - Contact information cards (Phone, Email, WhatsApp, Location)
   - Contact form with validation
   - Business hours display
   - Emergency support section

#### Components Created:
- **Navbar** - Sticky navigation with top bar (contact info, working hours)
- **Footer** - 4-column footer with links, services, contact info
- **Mock Data** (`/mock.js`) - Comprehensive mock data for all features

#### Design System:
- **Colors:** Sky-600 to Cyan-600 gradient (medical professional theme)
- **Typography:** Clean, professional sans-serif
- **Components:** Shadcn UI (Cards, Buttons, Forms, Dialogs, Tables, Badges, etc.)
- **Icons:** Lucide React (no emoji icons)
- **Toast:** Sonner for notifications
- **Layout:** Responsive (mobile-first design)

### Phase 2: Backend Development (PENDING)

#### API Contracts Required:

**1. Authentication APIs**
```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
GET /api/auth/me
```

**2. Service Request APIs**
```
POST /api/service-requests (Create new request)
GET /api/service-requests (Get all user's requests)
GET /api/service-requests/:id (Get specific request)
PATCH /api/service-requests/:id (Update status - Admin only)
DELETE /api/service-requests/:id (Cancel request)
```

**3. Equipment APIs**
```
GET /api/equipment (List refurbished equipment with filters)
GET /api/equipment/:id (Get equipment details)
POST /api/equipment (Add equipment - Admin only)
PATCH /api/equipment/:id (Update equipment - Admin only)
DELETE /api/equipment/:id (Remove equipment - Admin only)
```

**4. Inquiry/Contact APIs**
```
POST /api/inquiries (Equipment purchase inquiry)
POST /api/contact (Contact form submission)
GET /api/inquiries (Get all inquiries - Admin)
```

**5. Admin Dashboard APIs**
```
GET /api/admin/dashboard/stats (Service stats, revenue, etc.)
GET /api/admin/service-requests (All requests with filters)
PATCH /api/admin/service-requests/:id/assign (Assign to engineer)
GET /api/admin/customers (Customer list)
```

#### Database Models:

**User Model**
- id, name, email, password (hashed), phone, organization
- role (user/admin), createdAt, updatedAt

**ServiceRequest Model**
- id, userId, equipmentType, brand, model, serialNumber
- issueDescription, priority, status, preferredDate
- requestDate, estimatedCompletion, completedDate
- assignedEngineer, notes

**Equipment Model**
- id, name, brand, category, price, originalPrice
- condition, warranty, year, image, inStock
- description, createdAt, updatedAt

**Inquiry Model**
- id, name, email, phone, equipmentId, message
- status, createdAt

**Contact Model**
- id, name, email, phone, subject, message
- createdAt

#### Integration Points:
- Email notifications (service confirmations, status updates)
- WhatsApp integration for instant communication
- Payment gateway (for equipment purchases - Future)
- File upload for equipment images/documents

### Phase 3: Admin Dashboard (PENDING)
- Service request management interface
- Equipment inventory management
- Customer database
- Analytics and reporting
- Engineer assignment system

### Phase 4: Advanced Features (FUTURE)
- Real-time chat support
- Payment integration for equipment purchases
- Equipment service history
- AMC (Annual Maintenance Contract) management
- Automated email/SMS notifications
- Mobile app

## Current Implementation Status

### ✅ Completed (Frontend with Mock Data)
- All 9 pages fully functional with mock data
- Responsive design
- Navigation system
- Form validation
- Local storage for user data and requests
- Professional medical-themed UI

### 📋 Next Tasks (Priority Order)

**P0 - Critical**
1. Implement backend authentication system
2. Create MongoDB models for User, ServiceRequest, Equipment
3. Build service request CRUD APIs
4. Integrate frontend with backend (remove mock data)
5. Add backend validation and error handling

**P1 - High Priority**
6. Admin dashboard backend APIs
7. Equipment management APIs
8. Email notification system
9. File upload functionality
10. Testing (E2E, API testing)

**P2 - Medium Priority**
11. Advanced search and filtering
12. Equipment service history tracking
13. Analytics dashboard
14. PDF report generation
15. WhatsApp Business API integration

## Technical Stack
- **Frontend:** React 19, React Router, Shadcn UI, TailwindCSS, Axios
- **Backend:** FastAPI (Python), Motor (MongoDB async driver)
- **Database:** MongoDB
- **Authentication:** JWT tokens
- **State:** Local Storage (frontend), MongoDB (backend)
- **Deployment:** Emergent Platform

## Key Features Summary
✅ Multi-page responsive website  
✅ Service booking system  
✅ Equipment e-commerce catalog  
✅ User authentication  
✅ User dashboard  
✅ Admin capabilities (planned)  
✅ Contact & inquiry forms  
✅ Professional medical design  

---
**Last Updated:** April 14, 2024  
**Status:** Phase 1 Complete - Ready for Backend Development
