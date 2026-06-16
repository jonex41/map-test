export interface Coordinate {
  latitude: number;
  longitude: number;
}

export interface DriverInfo {
  name: string;
  carModel: string;
  licensePlate: string;
  rating: number;
  photoUrl?: string;
}

export interface TripSummary {
  distance: string;
  duration: string;
  fare: string;
  startTime: string;
  endTime: string;
}

export interface RideState {
  status: 'loading' | 'active' | 'arrived' | 'error';
  driverPosition: Coordinate;
  destination: Coordinate;
  driverInfo: DriverInfo | null;
  eta: string;
  tripSummary: TripSummary | null;
  error: string | null;
}

export type RideStatus = 'loading' | 'active' | 'arrived' | 'error';
