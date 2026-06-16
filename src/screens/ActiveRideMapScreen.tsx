import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Animated,
} from "react-native";
import {
  Map,
  Camera,
  Marker,
  GeoJSONSource,
  Layer,
} from "@maplibre/maplibre-react-native";
import { RideState } from "../types";
import { DriverInfoCard } from "../components/DriverInfoCard";
import { MOCK_ROUTE_COORDINATES } from "../data/mockData";

const { width, height } = Dimensions.get("window");

const MAP_STYLE_URL = "https://tiles.openfreemap.org/styles/liberty";

const driverRouteFeatureCollection: GeoJSON.FeatureCollection<GeoJSON.LineString> = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      geometry: {
        type: "LineString",
        coordinates: MOCK_ROUTE_COORDINATES.map((c) => [c.longitude, c.latitude]),
      },
      properties: {},
    },
  ],
};

interface ActiveRideMapScreenProps {
  state: RideState;
}

export const ActiveRideMapScreen: React.FC<ActiveRideMapScreenProps> = ({
  state,
}) => {
  const animatedLatitude = useRef(
    new Animated.Value(state.driverPosition.latitude),
  ).current;
  const animatedLongitude = useRef(
    new Animated.Value(state.driverPosition.longitude),
  ).current;

  const [driverLat, setDriverLat] = useState(state.driverPosition.latitude);
  const [driverLng, setDriverLng] = useState(state.driverPosition.longitude);

  useEffect(() => {
    const latListenerId = animatedLatitude.addListener(({ value }) =>
      setDriverLat(value),
    );
    const lngListenerId = animatedLongitude.addListener(({ value }) =>
      setDriverLng(value),
    );
    return () => {
      animatedLatitude.removeListener(latListenerId);
      animatedLongitude.removeListener(lngListenerId);
    };
  }, [animatedLatitude, animatedLongitude]);

  useEffect(() => {
    Animated.timing(animatedLatitude, {
      toValue: state.driverPosition.latitude,
      duration: 2000,
      useNativeDriver: false,
    }).start();
    Animated.timing(animatedLongitude, {
      toValue: state.driverPosition.longitude,
      duration: 2000,
      useNativeDriver: false,
    }).start();
  }, [state.driverPosition, animatedLatitude, animatedLongitude]);

  return (
    <View style={styles.container}>
      <Map
        style={styles.map}
        mapStyle={MAP_STYLE_URL}
        logo={false}
        attribution
        compass
      >
        <Camera
          center={[driverLng, driverLat]}
          zoom={14}
          easing="ease"
          duration={1000}
        />

        <GeoJSONSource id="driver-route" data={driverRouteFeatureCollection}>
          <Layer
            id="driver-route-line"
            type="line"
            paint={{
              "line-color": "#2563eb",
              "line-width": 5,
              "line-opacity": 0.85,
            }}
            layout={{
              "line-cap": "round",
              "line-join": "round",
            }}
          />
        </GeoJSONSource>

        <Marker lngLat={[driverLng, driverLat]} anchor="center">
          <View style={styles.driverMarker}>
            <Text style={styles.markerEmoji}>🚗</Text>
          </View>
        </Marker>

        <Marker
          lngLat={[state.destination.longitude, state.destination.latitude]}
          anchor="center"
        >
          <View style={styles.destinationMarker}>
            <Text style={styles.markerEmoji}>📍</Text>
          </View>
        </Marker>
      </Map>

      <View style={styles.cardContainer}>
        {state.driverInfo && (
          <DriverInfoCard driverInfo={state.driverInfo} eta={state.eta} />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width,
    height,
  },
  driverMarker: {
    backgroundColor: "#2563eb",
    padding: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#fff",
  },
  destinationMarker: {
    backgroundColor: "#ef4444",
    padding: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#fff",
  },
  markerEmoji: {
    fontSize: 18,
  },
  cardContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
});
