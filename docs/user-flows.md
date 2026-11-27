# User Flows

## Project: BanglaCare

---

## Primary User Flow: Finding a Healthcare Facility

```
[Home Page]
    |
    |-- User sees service category buttons
    |-- User clicks a category (e.g., "Hospital")
    |
    v
[Search Results Page]
    |
    |-- Results filtered to selected category
    |-- User can further filter by City, Type, or Service
    |-- User can type in the search box to search by name/location
    |
    v
[Facility Card]
    |
    |-- User reviews: name, type, location, hours, phone, services
    |-- User clicks "View Details"
    |
    v
[Facility Details Page]
    |
    |-- Full address, phone, hours, services
    |-- Emergency availability indicator
    |-- "Get Directions" → opens Google Maps
    |-- "Call" → initiates phone call (mobile)
```

---

## Secondary Flow: Search from Home

```
[Home Page]
    |
    |-- User types in search box
    |-- User clicks "Search" button
    |
    v
[Search Results Page]
    |
    |-- Results filtered by search query
    |-- User refines with filters if needed
    |
    v
[Facility Details Page]
    (same as above)
```

---

## Emergency Flow

```
[Any Page]
    |
    |-- User clicks "Emergency" in navigation
    |
    v
[Emergency Page]
    |
    |-- Emergency alert shown prominently
    |-- National emergency numbers displayed (clickable)
    |-- List of emergency-capable demo facilities
    |
    |-- User clicks phone number → calls emergency services
```

---

## Language Switching Flow

```
[Any Page]
    |
    |-- User clicks language toggle button (top right)
    |-- Interface switches between English and Bangla instantly
    |-- All navigation, labels, buttons, and headings update
```

---

## Error / Not Found Flow

```
[User navigates to unknown URL]
    |
    v
[404 Not Found Page]
    |
    |-- Friendly message
    |-- "Go to Home" button
```

---

## Notes

- The primary flow is designed to be achievable in 3-4 taps/clicks on mobile
- Language switching is available on every page
- Emergency access is always visible in the navigation
- All flows avoid login or registration requirements

---

*These flows should be validated and refined through usability testing.*
