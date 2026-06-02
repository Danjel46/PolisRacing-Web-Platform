# Polis Racing Academy

Polis Racing Academy is a React + Vite application for a motorsport academy. It presents the team, drivers, race calendar, car details, and an admin panel for managing drivers.

## Main Features

- React components organized by pages, reusable components, hooks, data, and assets
- React Router navigation between Home, About, Drivers, Calendar, Car, Contact, and Admin
- Driver listing with reusable cards
- Admin form for creating and editing driver data
- Basic CRUD for drivers: create, read, update, and delete
- LocalStorage persistence for driver data
- Fake API-style race calendar loaded with `useEffect`
- Responsive UI with local image assets

## Project Requirements Covered

- React
- Components
- State management
- Props
- Hooks
- Routing
- Forms
- API / Fake API integration
- Clean code organization
- UI design

## How To Run

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal, usually:

```bash
http://localhost:5173
```

## Notes

Driver data is saved in LocalStorage using the key `polis-racing-drivers-v6`. If old data causes issues, clear the LocalStorage entry for the local site and refresh the page.
"# PolisRacing-Web-Platform" 
