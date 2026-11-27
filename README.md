# BanglaCare
<<<<<<< HEAD

A bilingual (Bangla/English) healthcare service discovery web application for Bangladesh.

> ⚠️ **Demo Application:** All facility data shown is sample/demo data only. This does not represent real healthcare providers. Do not use this application for actual medical decisions.

---

## Project Overview

BanglaCare helps users in Bangladesh find and understand appropriate healthcare services and facilities. It is a service discovery tool — not a medical advice or appointment booking system.

---

## The Problem

Finding the right healthcare facility in Bangladesh can be difficult. People often don't know what services are available nearby, what types of facilities exist, or how to contact them. This problem is especially acute for users with low digital literacy or those accessing information via mobile devices.

---

## HCI Motivation

This project is part of a Human-Computer Interaction (HCI) research project. The design prioritizes:

- **Accessibility** for users with varying digital literacy levels
- **Mobile-first** design for users primarily on smartphones
- **Bilingual support** (Bangla and English) to reduce language barriers
- **Simple navigation** using large buttons and clear visual hierarchy
- **Service discovery** without requiring medical knowledge

---

## Target Users

- General members of the public in Bangladesh needing healthcare
- Family members searching for healthcare on behalf of relatives
- Users with limited digital literacy
- Users primarily accessing via mobile devices
- Users who prefer Bangla-language interfaces

---

## Features

- **Home page** with service category cards and search
- **Service categories:** Doctor, Hospital, Diagnostic, Dental, Eye Care, Emergency
- **Search** by facility name, area, or city
- **Filters** by city, facility type, and service
- **Facility details** with address, hours, phone, and services
- **Google Maps integration** for directions
- **Emergency page** with official Bangladesh emergency numbers
- **Bilingual interface** — toggle between English and Bangla
- **Mobile-responsive** design
- **Accessible** — semantic HTML, keyboard navigation, focus states, ARIA labels
- **404 page** for invalid routes

---

## Technology

| Technology | Purpose |
|-----------|---------|
| React 18 | UI framework |
| Vite | Build tool and dev server |
| JavaScript | Language |
| react-router-dom | Client-side routing |
| CSS (plain) | Styling |
| Local JSON | Demo data |

No TypeScript, Next.js, Redux, Firebase, or backend.

---

## Installation

```bash
# Clone or download the project
cd banglacare

# Install dependencies
npm install
```

---

## Running Locally

```bash
npm run dev
```

Then open `http://localhost:5173` in your browser.

---

## Build

```bash
npm run build
```

Output is in the `dist/` directory.

---

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx / .css
│   ├── Footer.jsx / .css
│   ├── ServiceCard.jsx / .css
│   ├── FacilityCard.jsx / .css
│   ├── SearchBar.jsx / .css
│   ├── FilterPanel.jsx / .css
│   └── LanguageSwitcher.jsx / .css
│
├── context/
│   └── LanguageContext.jsx
│
├── pages/
│   ├── Home.jsx / .css
│   ├── Services.jsx / .css
│   ├── SearchResults.jsx / .css
│   ├── FacilityDetails.jsx / .css
│   ├── Emergency.jsx / .css
│   ├── About.jsx / .css
│   └── NotFound.jsx / .css
│
├── data/
│   ├── facilities.json     ← 25 demo facilities
│   └── translations.js     ← All bilingual strings
│
├── App.jsx
├── main.jsx
└── index.css

docs/
├── problem-definition.md
├── user-research-plan.md
├── personas.md
├── user-flows.md
├── usability-testing.md
└── hci-case-study.md
```

---

## Demo Data Disclaimer

All facility data in `src/data/facilities.json` is fictional demo data created for demonstration purposes only. Facility names, addresses, and phone numbers do not represent real healthcare providers. Example names include "BanglaCare Demo General Hospital" and "CarePoint Dental Demo".

Emergency contact numbers shown on the Emergency page (999, 102, 199) are real official government numbers for Bangladesh.

---

## HCI Methodology

This project follows a user-centered design process:

1. **Problem definition** — Identifying the healthcare discovery problem
2. **User research** *(planned)* — Interviews and contextual inquiry
3. **Persona development** *(provisional)* — Based on initial assumptions, to be validated
4. **User flow mapping** — Defining the main user journeys
5. **Prototype** — This React application
6. **Usability testing** *(planned)* — Task-based testing with real users
7. **Iteration** *(planned)* — Design improvements based on findings

See the `docs/` directory for full HCI documentation.

---

## Future Improvements

- Real healthcare facility data (requires partnership with data providers)
- Backend API for scalable data management
- Appointment booking integration
- Facility ratings or reviews
- Geolocation-based search ("near me")
- More cities and rural areas
- Offline capability
- Accessibility audit and improvements

---

## License

This is a university HCI project for educational and portfolio purposes.
=======
Human-Centered Healthcare Information &amp; Service Navigation
>>>>>>> 90f4fb153e5ef39c3b934d6661d9c55c50170160
