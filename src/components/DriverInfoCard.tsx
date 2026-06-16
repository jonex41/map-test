import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { DriverInfo } from '../types';

interface DriverInfoCardProps {
  driverInfo: DriverInfo;
  eta: string;
}

export const DriverInfoCard: React.FC<DriverInfoCardProps> = ({ driverInfo, eta }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>👤</Text>
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.name}>{driverInfo.name}</Text>
          <Text style={styles.rating}>⭐ {driverInfo.rating}</Text>
        </View>
        <View style={styles.etaBadge}>
          <Text style={styles.etaText}>{eta}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.carInfo}>
        <Text style={styles.carLabel}>Vehicle</Text>
        <Text style={styles.carValue}>{driverInfo.carModel}</Text>
        <Text style={styles.plate}>{driverInfo.licensePlate}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#e5e7eb',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 24,
  },
  headerInfo: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1f2937',
  },
  rating: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 2,
  },
  etaBadge: {
    backgroundColor: '#2563eb',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
  },
  etaText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#e5e7eb',
    marginBottom: 12,
  },
  carInfo: {
    gap: 4,
  },
  carLabel: {
    fontSize: 12,
    color: '#9ca3af',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  carValue: {
    fontSize: 16,
    color: '#374151',
    fontWeight: '500',
  },
  plate: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '600',
  },
});

