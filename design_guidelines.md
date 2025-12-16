# Design Guidelines: NailedxDorothy Nail Appointment Booking

## Design Approach
**Reference-Based:** Drawing inspiration from modern beauty service platforms (Glossier, Square Appointments, Treatwell) with emphasis on feminine elegance, clean booking interfaces, and visual portfolio displays. Pink and white color scheme as specified creates a soft, professional aesthetic.

## Core Design Elements

### Typography
- **Headings:** Playfair Display or similar serif for elegant, feminine headlines (48px-64px for hero, 32px-40px for sections)
- **Body:** Inter or Poppins for clean readability (16px-18px base, 14px for form labels)
- **Accent:** Script font for "NailedxDorothy" branding (Pacifico or Great Vibes)
- **Weights:** Light (300) for subheadings, Regular (400) for body, Semibold (600) for CTAs

### Layout System
**Spacing:** Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Section padding: py-16 to py-24 (desktop), py-12 (mobile)
- Component gaps: gap-6 to gap-8 for grids
- Form spacing: space-y-6 for vertical forms
- Container: max-w-7xl with px-6 for content areas

### Component Library

**Navigation:**
- Sticky header with logo left, navigation center/right
- Soft shadow on scroll for depth
- "Book Now" CTA prominently displayed

**Hero Section:**
- Full-width hero with elegant nail imagery background (high-quality salon/nail art photo)
- Centered headline: "NailedxDorothy" in decorative script
- Subheading: Service tagline
- Primary CTA button with blurred background overlay
- Hero height: 70vh to 85vh

**Booking Interface:**
- Card-based form with generous padding (p-8 to p-10)
- Calendar date picker with visual availability indicators
- Time slot grid showing available/booked times
- Two-column layout on desktop: date selector left, time slots right
- Confirmation screen with appointment details in styled card

**Admin Dashboard:**
- Toggle switches for blocking/unblocking time slots
- Calendar view with click-to-block functionality
- Appointment list with client details in table/card format
- Sidebar navigation for admin sections

**Nail Gallery:**
- Masonry grid showcasing nail work (2-3 columns desktop, 1 mobile)
- Hover overlay with subtle zoom effect
- Integrated throughout site: above footer, between sections
- Images should feature diverse nail designs on pink/white backgrounds

**Appointment Confirmation:**
- Success card with checkmark icon
- Appointment details in organized layout
- Action buttons: Add to Calendar, Print, Share

### Images
**Hero Image:** Large, professional photo of beautifully manicured nails or elegant salon setting with pink/white tones. Should convey luxury and professionalism.

**Gallery Images (8-12 photos):**
- Close-up nail art showcasing various designs
- Pink and white themed nail sets
- Detailed work examples (French tips, gems, patterns)
- Hand positioning that shows elegance
- Clean, well-lit photography with soft shadows

**Placement:**
- Hero section: Full-width background
- Services section: Small nail icons/photos beside each service
- Gallery section: Grid below booking form
- Footer: Background pattern of subtle nail silhouettes

### Form Design
- Floating labels or clear top-aligned labels
- Rounded input fields (rounded-lg to rounded-xl)
- Focus states with pink accent
- Radio buttons for service selection with custom styling
- Generous touch targets (min-h-12) for mobile
- Inline validation with helpful error messages

### Button Hierarchy
- **Primary CTA:** Large, rounded buttons for "Book Appointment"
- **Secondary:** Outline buttons for "View Availability" 
- **Admin actions:** Smaller, utility buttons for management tasks
- Hero buttons: Implement blurred backgrounds for contrast on images

### Cards & Containers
- Elevated cards with soft shadows (shadow-lg)
- Rounded corners (rounded-2xl) for modern feel
- Inner padding: p-6 to p-8
- Service cards in 3-column grid showing services offered

### Responsive Behavior
- Mobile: Stack all multi-column layouts to single column
- Tablet: 2-column for services/gallery
- Desktop: Full multi-column layouts
- Booking form: Single column on mobile, side-by-side on desktop

### Special Features
- Availability calendar with color-coded states (available/booked/blocked)
- Real-time slot updates as dates change
- Smooth transitions between booking steps
- Success animations on appointment confirmation
- Admin toggle switches with instant visual feedback

This design creates a professional, feminine booking experience that showcases your work while providing intuitive appointment management.