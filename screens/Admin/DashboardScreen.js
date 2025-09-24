import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, ScrollView, RefreshControl } from 'react-native';

const DashboardScreen = ({ navigation }) => {
  const [dashboardData, setDashboardData] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  // Mock dashboard data - replace with Firebase Firestore queries
  const mockDashboardData = {
    totalUsers: 45,
    totalRooms: 8,
    activeBookings: 12,
    totalBookings: 156,
    recentBookings: [
      {
        id: 'booking1',
        roomName: 'Conference Room A',
        teamName: 'Development Team',
        startTime: '10:00',
        endTime: '11:30',
        date: '2024-01-15',
      },
      {
        id: 'booking2',
        roomName: 'Meeting Room B',
        teamName: 'Design Team',
        startTime: '14:00',
        endTime: '15:00',
        date: '2024-01-15',
      },
      {
        id: 'booking3',
        roomName: 'Huddle Space C',
        teamName: 'QA Team',
        startTime: '09:00',
        endTime: '10:00',
        date: '2024-01-16',
      },
    ],
    roomStatus: [
      { name: 'Conference Room A', status: 'occupied' },
      { name: 'Meeting Room B', status: 'occupied' },
      { name: 'Huddle Space C', status: 'available' },
      { name: 'Training Room D', status: 'available' },
    ],
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    // TODO: Implement Firebase Firestore queries for dashboard data
    // const usersSnapshot = await getDocs(collection(db, 'users'));
    // const roomsSnapshot = await getDocs(collection(db, 'rooms'));
    // const bookingsSnapshot = await getDocs(collection(db, 'bookings'));
    
    setDashboardData(mockDashboardData);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadDashboardData();
    setRefreshing(false);
  };

  const getStatusColor = (status) => {
    return status === 'available' ? '#10b981' : '#ef4444';
  };

  const getStatusText = (status) => {
    return status === 'available' ? 'Available' : 'Occupied';
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.header}>
          <Text style={styles.title}>Admin Dashboard</Text>
          <Text style={styles.subtitle}>System overview and management</Text>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{dashboardData?.totalUsers}</Text>
            <Text style={styles.statLabel}>Total Users</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{dashboardData?.totalRooms}</Text>
            <Text style={styles.statLabel}>Total Rooms</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{dashboardData?.activeBookings}</Text>
            <Text style={styles.statLabel}>Active Bookings</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{dashboardData?.totalBookings}</Text>
            <Text style={styles.statLabel}>Total Bookings</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsContainer}>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => navigation.navigate('UserManagement')}
            >
              <Text style={styles.actionButtonText}>Manage Users</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => navigation.navigate('RoomManagement')}
            >
              <Text style={styles.actionButtonText}>Manage Rooms</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Room Status */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Room Status</Text>
          <View style={styles.roomStatusContainer}>
            {dashboardData?.roomStatus.map((room, index) => (
              <View key={index} style={styles.roomStatusCard}>
                <Text style={styles.roomName}>{room.name}</Text>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(room.status) }]}>
                  <Text style={styles.statusText}>{getStatusText(room.status)}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Recent Bookings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Bookings</Text>
          <View style={styles.bookingsContainer}>
            {dashboardData?.recentBookings.map((booking) => (
              <View key={booking.id} style={styles.bookingCard}>
                <View style={styles.bookingHeader}>
                  <Text style={styles.bookingRoom}>{booking.roomName}</Text>
                  <Text style={styles.bookingDate}>{booking.date}</Text>
                </View>
                <Text style={styles.bookingTeam}>{booking.teamName}</Text>
                <Text style={styles.bookingTime}>
                  {booking.startTime} - {booking.endTime}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 20,
    paddingTop: 10,
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3b82f6',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#64748b',
    textAlign: 'center',
  },
  section: {
    padding: 20,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 12,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#3b82f6',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  roomStatusContainer: {
    gap: 8,
  },
  roomStatusCard: {
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  roomName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '500',
  },
  bookingsContainer: {
    gap: 8,
  },
  bookingCard: {
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  bookingRoom: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
  },
  bookingDate: {
    fontSize: 12,
    color: '#64748b',
  },
  bookingTeam: {
    fontSize: 13,
    color: '#374151',
    marginBottom: 2,
  },
  bookingTime: {
    fontSize: 12,
    color: '#64748b',
  },
});

export default DashboardScreen; 