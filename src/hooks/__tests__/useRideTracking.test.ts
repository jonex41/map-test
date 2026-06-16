import { act, renderHook } from '@testing-library/react-native';
import { useRideTracking } from '../useRideTracking';
import {
  MOCK_DRIVER,
  MOCK_ROUTE_COORDINATES,
  MOCK_TRIP_SUMMARY,
} from '../../data/mockData';

const INITIAL_LOAD_DELAY_MS = 1500;
const MOVEMENT_INTERVAL_MS = 3000;
const FULL_RIDE_MS =
  MOCK_ROUTE_COORDINATES.length * MOVEMENT_INTERVAL_MS;

describe('useRideTracking - trip completion', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('transitions to "arrived" with trip summary when the route is exhausted', async () => {
    const { result, unmount } = await renderHook(() => useRideTracking());

    await act(async () => {
      jest.advanceTimersByTime(INITIAL_LOAD_DELAY_MS);
    });

    expect(result.current.state.status).toBe('active');
    expect(result.current.state.driverInfo).toEqual(MOCK_DRIVER);
    expect(result.current.state.tripSummary).toBeNull();

    await act(async () => {
      jest.advanceTimersByTime(FULL_RIDE_MS);
    });

    expect(result.current.state.status).toBe('arrived');
    expect(result.current.state.eta).toBe('Arrived');
    expect(result.current.state.tripSummary).toEqual(MOCK_TRIP_SUMMARY);
    expect(result.current.state.driverPosition).toEqual(
      MOCK_ROUTE_COORDINATES[MOCK_ROUTE_COORDINATES.length - 1],
    );

    await act(async () => {
      await unmount();
    });
  });

  it('stops updating driver position after the trip is completed', async () => {
    const { result, unmount } = await renderHook(() => useRideTracking());

    await act(async () => {
      jest.advanceTimersByTime(INITIAL_LOAD_DELAY_MS);
    });

    await act(async () => {
      jest.advanceTimersByTime(FULL_RIDE_MS);
    });

    expect(result.current.state.status).toBe('arrived');
    const positionAtArrival = result.current.state.driverPosition;
    const summaryAtArrival = result.current.state.tripSummary;

    await act(async () => {
      jest.advanceTimersByTime(MOVEMENT_INTERVAL_MS * 10);
    });

    expect(result.current.state.status).toBe('arrived');
    expect(result.current.state.driverPosition).toEqual(positionAtArrival);
    expect(result.current.state.tripSummary).toEqual(summaryAtArrival);

    await act(async () => {
      await unmount();
    });
  });

  it('resets to a new ride when completeRide is called after arrival', async () => {
    const { result, unmount } = await renderHook(() => useRideTracking());

    await act(async () => {
      jest.advanceTimersByTime(INITIAL_LOAD_DELAY_MS);
    });

    await act(async () => {
      jest.advanceTimersByTime(FULL_RIDE_MS);
    });

    expect(result.current.state.status).toBe('arrived');

    await act(async () => {
      result.current.completeRide();
      jest.advanceTimersByTime(INITIAL_LOAD_DELAY_MS);
    });

    expect(result.current.state.status).toBe('active');
    expect(result.current.state.driverPosition).toEqual(MOCK_ROUTE_COORDINATES[0]);
    expect(result.current.state.driverInfo).toEqual(MOCK_DRIVER);
    expect(result.current.state.tripSummary).toBeNull();

    await act(async () => {
      await unmount();
    });
  });
});
