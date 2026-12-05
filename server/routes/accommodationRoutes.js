

import express from "express";
import { calculateDistance } from "../services/distanceService.js";

const router = express.Router();

// Temporary demo accommodation data with approximate coordinates
const accommodations = [
  {
    id: 1,
    name: "Sunrise Corporate Accommodation",
    city: "Hyderabad",
    area: "Gachibowli",
    price: 7000,
    rating: 4.2,
    type: "PG",
    latitude: 17.4401,
    longitude: 78.3489
  },
  {
    id: 2,
    name: "Green Nest PG",
    city: "Hyderabad",
    area: "Kondapur",
    price: 6500,
    rating: 4.0,
    type: "PG",
    latitude: 17.4615,
    longitude: 78.3568
  },
  {
    id: 3,
    name: "Urban Stay PG",
    city: "Hyderabad",
    area: "Madhapur",
    price: 8000,
    rating: 4.5,
    type: "PG",
    latitude: 17.4483,
    longitude: 78.3915
  },
  {
    id: 4,
    name: "Comfort Living PG",
    city: "Hyderabad",
    area: "HITEC City",
    price: 7500,
    rating: 4.3,
    type: "PG",
    latitude: 17.4435,
    longitude: 78.3772
  }
];

// Search accommodations and calculate their distances
router.get("/search", (req, res) => {
  const { city, latitude, longitude } = req.query;

  if (!city || latitude === undefined || longitude === undefined) {
    return res.status(400).json({
      success: false,
      message: "City, latitude and longitude are required."
    });
  }

  const workplaceLatitude = Number(latitude);
  const workplaceLongitude = Number(longitude);

  if (
    !Number.isFinite(workplaceLatitude) ||
    !Number.isFinite(workplaceLongitude) ||
    Math.abs(workplaceLatitude) > 90 ||
    Math.abs(workplaceLongitude) > 180
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid workplace coordinates."
    });
  }

  const results = accommodations
    .filter(
      (item) =>
        item.city.toLowerCase() === city.trim().toLowerCase()
    )
    .map((item) => ({
      ...item,
      distance: calculateDistance(
        workplaceLatitude,
        workplaceLongitude,
        item.latitude,
        item.longitude
      )
    }))
    .sort((a, b) => a.distance - b.distance);

  res.json({
    success: true,
    demo: true,
    count: results.length,
    data: results
  });
});

export default router;
