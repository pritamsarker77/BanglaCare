# HCI Case Study

## Project: BanglaCare — Healthcare Service Discovery for Bangladesh

---

## Overview

BanglaCare is a Human-Computer Interaction project exploring how to design a healthcare service discovery interface for users in Bangladesh, including those with varying levels of digital literacy.

---

## 1. Research Phase

**Status: Planned — not yet conducted**

### Planned activities:
- Semi-structured interviews with potential users (see `user-research-plan.md`)
- Contextual inquiry to understand existing healthcare discovery behaviors
- Competitive analysis of existing tools

### Questions to investigate:
- How do people currently find healthcare in Bangladesh?
- What barriers exist to healthcare discovery?
- What are the literacy and language considerations?

### Deliverables:
- Interview notes and transcripts
- Thematic analysis
- Refined problem statement
- Validated (or revised) personas

---

## 2. Analysis Phase

**Status: Partial — based on assumptions**

### Current outputs:
- Problem definition (see `problem-definition.md`)
- Provisional personas (see `personas.md`) — to be validated
- Initial user flows (see `user-flows.md`) — to be validated

### Planned outputs:
- Affinity map from research data
- Journey map
- Refined problem statement

---

## 3. Design Phase

**Status: In progress**

### Key design decisions made:
- Mobile-first responsive layout
- Large touch targets and clear visual hierarchy for low digital literacy users
- Bilingual (Bangla/English) interface via language toggle
- Service category cards on home page for visual navigation
- Simple filter panel rather than complex search interface
- Demo data disclaimer on all pages to prevent misuse

### Design principles applied:
- Simplicity over features
- Accessibility (semantic HTML, focus states, contrast, aria labels)
- Progressive disclosure (categories → results → details)
- Consistent navigation

---

## 4. Prototype Phase

**Status: Complete (v1)**

### What was built:
- React/Vite web application
- 6 pages: Home, Services, Search/Results, Facility Details, Emergency, About
- Bilingual translations (English and Bangla)
- 25 demo facilities across 9 Bangladesh cities
- Working search and filter (by city, type, service)
- Google Maps directions link
- Emergency contact numbers
- 404 fallback page

### Technology:
- React 18, Vite, JavaScript
- react-router-dom for routing
- Local JSON data (no backend)
- Pure CSS (no framework)

---

## 5. Testing Phase

**Status: Planned — not yet conducted**

### Planned:
- Usability testing with 5+ participants (see `usability-testing.md`)
- Think-aloud protocol
- Task-based evaluation

### Metrics to collect:
- Task completion rate
- Time on task
- Error rate
- SUS score

---

## 6. Iteration Phase

**Status: To be conducted after testing**

Design changes will be driven by:
- Usability test findings
- Severity-prioritized issue list
- Re-testing to validate fixes

---

## 7. Implementation Phase

**Status: v1 complete**

The current implementation represents v1 of the prototype. It is a frontend-only application using demo data.

Future implementation considerations:
- Real healthcare facility data
- Backend API
- Server-side search
- CMS for data management

---

## 8. Final Evaluation

**Status: To be conducted**

Final evaluation will assess:
- Whether the design meets the original problem definition
- Improvement in usability metrics compared to initial testing
- User satisfaction scores

---

## Limitations

- All data is demo/sample — no real facility data
- Provisional personas not validated through research
- No real user testing has been conducted yet
- Application is v1 only

---

*This case study will be updated as research, testing, and iteration are completed.*
