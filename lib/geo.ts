export function haversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export const INDIA_STATE_CENTROIDS: Record<
  string,
  { lat: number; lon: number }
> = {
  Bihar: { lat: 25.0961, lon: 85.3131 },
  "Uttar Pradesh": { lat: 26.8467, lon: 80.9462 },
  Maharashtra: { lat: 19.7515, lon: 75.7139 },
  "Tamil Nadu": { lat: 11.1271, lon: 78.6569 },
  Assam: { lat: 26.2006, lon: 92.9376 },
  Rajasthan: { lat: 27.0238, lon: 74.2179 },
  Delhi: { lat: 28.7041, lon: 77.1025 },
  Karnataka: { lat: 15.3173, lon: 75.7139 },
  "West Bengal": { lat: 22.9868, lon: 87.855 },
  Odisha: { lat: 20.9517, lon: 85.0985 },
  "Madhya Pradesh": { lat: 22.9734, lon: 78.6569 },
  Gujarat: { lat: 22.2587, lon: 71.1924 },
  Kerala: { lat: 10.8505, lon: 76.2711 },
  Punjab: { lat: 31.1471, lon: 75.3412 },
  Haryana: { lat: 29.0588, lon: 76.0856 },
  Jharkhand: { lat: 23.6102, lon: 85.2799 },
  Chhattisgarh: { lat: 21.2787, lon: 81.8661 },
  Uttarakhand: { lat: 30.0668, lon: 79.0193 },
};
