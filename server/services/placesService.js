
export const findWorkplaceCoordinates = async (workplace, city) => {
  const query = `${workplace}, ${city}, India`;

  const url = new URL(
    "https://nominatim.openstreetmap.org/search"
  );

  url.searchParams.set("q", query);
  url.searchParams.set("format", "jsonv2");
  url.searchParams.set("limit", "1");

  const response = await fetch(url, {
    headers: {
      "User-Agent": "WorkNest/1.0 (workplace accommodation finder)"
    }
  });

  if (!response.ok) {
    throw new Error("Unable to find workplace location.");
  }

  const results = await response.json();

  if (!results.length) {
    throw new Error(
      "Workplace not found. Try entering its full name and city."
    );
  }

  return {
    latitude: Number(results[0].lat),
    longitude: Number(results[0].lon),
    displayName: results[0].display_name
  };
};
