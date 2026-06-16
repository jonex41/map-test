import { Coordinate, DriverInfo, TripSummary } from '../types';

export const INITIAL_DRIVER_POSITION: Coordinate = {
  latitude: 6.5774,
  longitude: 3.3211,
};

export const DESTINATION: Coordinate = {
  latitude: 6.4281,
  longitude: 3.4219,
};

export const MOCK_DRIVER: DriverInfo = {
  name: 'John Smith',
  carModel: 'Toyota Camry (White)',
  licensePlate: 'ABC-1234',
  rating: 4.8,
};

export const MOCK_TRIP_SUMMARY: TripSummary = {
  distance: '4.2 miles',
  duration: '18 minutes',
  fare: '$24.50',
  startTime: new Date(Date.now() - 18 * 60000).toISOString(),
  endTime: new Date().toISOString(),
};

export const MOCK_ROUTE_COORDINATES: Coordinate[] = [
  { latitude: 6.5774, longitude: 3.3211 },
  { latitude: 6.5700, longitude: 3.3300 },
  { latitude: 6.5600, longitude: 3.3380 },
  { latitude: 6.5500, longitude: 3.3450 },
  { latitude: 6.5380, longitude: 3.3500 },
  { latitude: 6.5250, longitude: 3.3550 },
  { latitude: 6.5120, longitude: 3.3620 },
  { latitude: 6.5000, longitude: 3.3700 },
  { latitude: 6.4880, longitude: 3.3780 },
  { latitude: 6.4780, longitude: 3.3850 },
  { latitude: 6.4700, longitude: 3.3920 },
  { latitude: 6.4620, longitude: 3.3980 },
  { latitude: 6.4550, longitude: 3.4050 },
  { latitude: 6.4490, longitude: 3.4110 },
  { latitude: 6.4430, longitude: 3.4150 },
  { latitude: 6.4380, longitude: 3.4180 },
  { latitude: 6.4340, longitude: 3.4200 },
  { latitude: 6.4310, longitude: 3.4210 },
  { latitude: 6.4290, longitude: 3.4215 },
  { latitude: 6.4281, longitude: 3.4219 },
];
