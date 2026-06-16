import { StatusBar } from 'expo-status-bar';
import { Fragment } from 'react';
import { useRideTracking } from './src/hooks/useRideTracking';
import { ActiveRideMapScreen } from './src/screens/ActiveRideMapScreen';
import { RideArrivalScreen } from './src/screens/RideArrivalScreen';
import { LoadingScreen } from './src/components/LoadingScreen';
import { ErrorScreen } from './src/components/ErrorScreen';

export default function App() {
  const { state, completeRide, resetRide } = useRideTracking();

  const renderScreen = () => {
    switch (state.status) {
      case 'loading':
        return <LoadingScreen />;
      case 'error':
        return (
          <ErrorScreen
            message={state.error ?? 'An unexpected error occurred.'}
            onRetry={resetRide}
          />
        );
      case 'active':
        return <ActiveRideMapScreen state={state} />;
      case 'arrived':
        return state.tripSummary ? (
          <RideArrivalScreen tripSummary={state.tripSummary} onCompleteRide={completeRide} />
        ) : (
          <ErrorScreen message="Trip summary is missing." onRetry={resetRide} />
        );
      default:
        return <ErrorScreen message="Unknown ride state." onRetry={resetRide} />;
    }
  };

  return (
    <Fragment>
      {renderScreen()}
      <StatusBar style="auto" />
    </Fragment>
  );
}
