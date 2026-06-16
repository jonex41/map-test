import { useState, useEffect, useRef, useCallback } from 'react';
import { RideState, RideStatus, Coordinate, TripSummary, DriverInfo } from '../types';
import {
  MOCK_ROUTE_COORDINATES,
  DESTINATION,
  MOCK_DRIVER,
  MOCK_TRIP_SUMMARY,
} from '../data/mockData';

export interface UseRideTrackingOptions {
  /** When true, simulates a connection error during initialization for testing error states. */
  simulateInitError?: boolean;
}

export interface UseRideTrackingReturn {
  state: RideState;
  completeRide: () => void;
  resetRide: () => void;
}

const MOVEMENT_INTERVAL_MS = 3000;
const INITIAL_LOAD_DELAY_MS = 1500;

export const calculateETA = (currentIndex: number, totalPoints: number): string => {
  const remainingPoints = totalPoints - currentIndex - 1;
  const etaMinutes = Math.max(1, Math.ceil(remainingPoints * 0.5));
  return `${etaMinutes} min`;
};

export const getInitialState = (): RideState => ({
  status: 'loading',
  driverPosition: MOCK_ROUTE_COORDINATES[0],
  destination: DESTINATION,
  driverInfo: null,
  eta: 'Calculating...',
  tripSummary: null,
  error: null,
});

export function useRideTracking(options?: UseRideTrackingOptions): UseRideTrackingReturn {
  const [state, setState] = useState<RideState>(getInitialState);
  const coordinateIndexRef = useRef(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const startRideSimulation = useCallback(() => {
    setState(prev => ({
      ...prev,
      status: 'active',
      driverInfo: MOCK_DRIVER,
      error: null,
    }));

    intervalRef.current = setInterval(() => {
      setState(prev => {
        const nextIndex = coordinateIndexRef.current + 1;

        if (nextIndex >= MOCK_ROUTE_COORDINATES.length) {
          return {
            ...prev,
            status: 'arrived' as RideStatus,
            tripSummary: MOCK_TRIP_SUMMARY,
            eta: 'Arrived',
          };
        }

        coordinateIndexRef.current = nextIndex;

        return {
          ...prev,
          driverPosition: MOCK_ROUTE_COORDINATES[nextIndex],
          eta: calculateETA(nextIndex, MOCK_ROUTE_COORDINATES.length),
        };
      });
    }, MOVEMENT_INTERVAL_MS);
  }, []);

  const initializeRide = useCallback(() => {
    clearTimers();
    setState(getInitialState());
    coordinateIndexRef.current = 0;

    timeoutRef.current = setTimeout(() => {
      if (options?.simulateInitError) {
        setState(prev => ({
          ...prev,
          status: 'error',
          error: 'Failed to connect to driver. Please try again.',
        }));
        return;
      }

      if (MOCK_ROUTE_COORDINATES.length === 0) {
        setState(prev => ({
          ...prev,
          status: 'error',
          error: 'Route data is unavailable. Please try again.',
        }));
        return;
      }

      startRideSimulation();
    }, INITIAL_LOAD_DELAY_MS);
  }, [clearTimers, options?.simulateInitError, startRideSimulation]);

  const completeRide = useCallback(() => {
    initializeRide();
  }, [initializeRide]);

  const resetRide = useCallback(() => {
    initializeRide();
  }, [initializeRide]);

  useEffect(() => {
    initializeRide();
    return () => {
      clearTimers();
    };
  }, [initializeRide, clearTimers]);

  useEffect(() => {
    if (state.status === 'arrived') {
      clearTimers();
    }
  }, [state.status, clearTimers]);

  return {
    state,
    completeRide,
    resetRide,
  };
}
