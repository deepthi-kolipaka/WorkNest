# WorkNest

### Find the best place to stay near your workplace.

WorkNest is a workplace-based accommodation discovery platform that helps students, interns, freshers, and working professionals find suitable PGs and accommodations near their workplace.

Instead of searching through hundreds of random PG listings, WorkNest helps users discover and rank nearby stays based on commute convenience.

## The Problem

Relocating to a new city for an internship, fellowship, or job comes with a common challenge: finding affordable and convenient accommodation near the workplace.

Traditional searches often result in:
- Too many irrelevant PG listings.
- Difficulty identifying actual commute distances.
- Time-consuming manual comparisons.
- Limited information about nearby accommodations.

## Our Solution

WorkNest simplifies accommodation discovery by allowing users to search using a company name, office location, or workplace address.

The platform identifies nearby accommodations, calculates commute distances, and ranks the available options.

## How It Works

1. Enter a company name or workplace location.
2. Find the workplace coordinates.
3. Discover nearby PGs and accommodations.
4. Calculate actual commute distances.
5. Rank accommodations by proximity.
6. View the location and route on Google Maps.

## Core Features – MVP

- **Workplace Search:** Search using company names or office locations.
- **Nearby Accommodation Discovery:** Find PGs around the selected workplace.
- **Distance Calculation:** Estimate commute distance and walking time.
- **Smart Ranking:** Sort accommodations by nearest first.
- **Ratings:** Display available accommodation ratings.
- **Google Maps Integration:** Open locations and view routes.

## Future Enhancements

- Budget-based filtering.
- Boys, girls, and co-living filters.
- Food and Wi-Fi availability filters.
- Verified PG listings.
- User reviews and ratings.
- AI-powered accommodation recommendations.
- Daily commute cost and time savings estimation.

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| Vite | Frontend tooling |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Google Places API | Workplace and place discovery |
| Google Maps Routes API | Route and commute calculation |

## Project Structure

```text
worknest/
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── hooks/
│       ├── utils/
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css/
│
├── server/
│   ├── config/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── middleware/
│   ├── utils/
│   └── server.js
│
├── docs/
├── .gitignore
└── README.md
```

## Current Development Status

**Phase 1 – MVP Development**

- [ ] Project setup
- [ ] Frontend development
- [ ] Backend development
- [ ] Workplace search
- [ ] Nearby PG discovery
- [ ] Distance calculation
- [ ] Accommodation ranking
- [ ] Google Maps integration

## Vision

Our vision is to make relocating easier by helping people find convenient accommodation near their workplaces.

Whether someone is moving for an internship, fellowship, first job, or professional opportunity, WorkNest aims to make finding a place to stay simpler and smarter.

## Contributing

WorkNest is currently under active development. Suggestions, feedback, and contributions are welcome.

## License

This project is currently under development. A license will be added before public distribution.

---

**WorkNest – Less searching. Better staying.**
