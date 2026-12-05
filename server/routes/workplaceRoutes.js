
import express from "express";
import { findWorkplaceCoordinates } from "../services/placesService.js";

const router = express.Router();

// Search for a workplace and find its coordinates
router.get("/search", async (req, res) => {
  const { workplace, city } = req.query;

  if (!workplace || !city) {
    return res.status(400).json({
      success: false,
      message: "Workplace and city are required."
    });
  }

  try {
    const location = await findWorkplaceCoordinates(
      workplace.trim(),
      city.trim()
    );

    res.json({
      success: true,
      message: "Workplace location found successfully.",
      data: {
        workplace,
        city,
        latitude: location.latitude,
        longitude: location.longitude,
        displayName: location.displayName
      }
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message || "Unable to find workplace."
    });
  }
});

export default router;
