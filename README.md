# CareConnect — Doctor Appointment Booking System

CareConnect is a web application built with **React**, **Vite**, and **Supabase** that lets patients browse doctors, filter by availability and specialty, book time slots, and manage their appointments[cite: 6, 11, 21, 29].

## Key Features

* **Doctor Directory & Filtering:** Search doctors by name or specialty, filter by specialty, gender, or Sunday availability, and see live result counts[cite: 11, 21].
* **Animated Doctor Cards:** Displays custom cartoon SVG doctor avatars with subtle animations alongside specialty, experience, qualifications, clinic/hospital location, languages, consultation fee, and a booking trigger[cite: 15, 19, 21].
* **Interactive Booking Modal:** Select an appointment date and time slot (with automatic conflict disabling for already-booked slots), enter patient details (name, 10-digit mobile number, email, gender, and date of birth), and automatically calculate age from the date of birth[cite: 14, 21].
* **Appointments Schedule & Persistence:** View booked appointments in a structured table, cancel bookings, and persist records in Supabase PostgreSQL (`doctors` and `appointments` tables) with `localStorage` fallback support during development[cite: 11, 14, 17, 29].
* **Responsive UI & Notifications:** Includes a fixed navigation bar, two-column hero section, responsive layouts across desktop, tablet, and mobile viewports, and toast status notifications[cite: 11, 20, 21].

## Tech Stack

* **Frontend:** React 19, Vite, JavaScript (ES Modules)[cite: 5, 6]
* **Styling:** Custom CSS with CSS variables, responsive grids, and keyframes animations[cite: 20]
* **Backend & Database:** Supabase (PostgreSQL with Row Level Security)[cite: 29]

## Environment Variables

Create a `.env` file in the project root with your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
