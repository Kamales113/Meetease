import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  FlatList, 
  TouchableOpacity, 
  SafeAreaView, 
  RefreshControl,
  Alert 
} from 'react-native';

// Try to import services, fallback if not available
let useAuth, RoomService, BookingService;
try {
  const authContext = require('../../contexts/AuthContext');
  useAuth = authContext.useAuth;
} catch (error) {
  console.warn('AuthContext not found, using fallback');
  useAuth = () => ({
    currentUser: { uid: 'mock-user-id' },
    userProfile: { firstName: 'User', displayName: 'User' }
  });
}

try {
  RoomService = require('../../services/RoomService').default;
} catch (error) {
  console.warn('RoomService not found, using fallback');
  RoomService = {
    getAllRooms: async () => [
      { id: 'room1', name: 'Conference Room A', capacity: 8, status: 'available', seatingLayout: 'U-shaped', features: ['projector'] },
      { id: 'room2', name: 'Meeting Room B', capacity: 4, status: 'occupied', seatingLayout: 'Boardroom', features: ['whiteboard'] },
      { id: 'room3', name: 'Huddle Space C', capacity: 6, status: 'available', seatingLayout: 'Round table', features: [] }
    ],
    subscribeToRooms: (callback) => {
      // Mock subscription
      setTimeout(() => {
        callback([
          { id: 'room1', name: 'Conference Room A', capacity: 8, status: 'available', seatingLayout: 'U-shaped', features: ['projector'] },
          { id: 'room2', name: 'Meeting Room B', capacity: 4, status: 'occupied', seatingLayout: 'Boardroom', features: ['whiteboard'] },
          { id: 'room3', name: 'Huddle Space C', capacity: 6, status: 'available', seatingLayout: 'Round table', features: [] }
        ]);
      }, 1000);
      return () => {}; // Mock unsubscribe
    }
  };
}

try {
  BookingService = require('../../services/BookingService').default;
} catch (error) {
  console.warn('BookingService not found, using fallback');
  BookingService = {
    getUserBookings: async () => [
      {
        id: 'booking1',
        roomName: 'Meeting Room B',
        teamName: 'Design Team',
        startTime: new Date('2024-01-15T10:00:00'),
        endTime: new Date('2024-01-15T11:30:00'),
        date: new Date('2024-01-15'),
        status: 'confirmed'
      }
    ],
    subscribeToBookings: (userId, role, callback) => {
      // Mock subscription
      setTimeout(() => {
        callback([
          {
            id: 'booking1',
            roomName: 'Meeting Room B',
            teamName: 'Design Team',
            startTime: new Date('2024-01-15T10:00:00'),
            endTime: new Date('2024-01-15T11:30:00'),
            date: new Date('2024-01-15'),
            status: 'confirmed'
          }
        ]);
      }, 1000);
      return () => {}; // Mock unsubscribe
    }
  };
}

const EmployeeHomeScreen = ({ navigation }) => {
  const { currentUser, userProfile } = useAuth();
  const [rooms, setRooms] = useState([]);
  const [currentBookings, setCurrentBookings] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
    setupRealTimeListeners();
  }, []);

  const setupRealTimeListeners = () => {
    // Real-time room updates
    const unsubscribeRooms = RoomService.subscribeToRooms((updatedRooms) => {
      setRooms(updatedRooms);
    });

    // Real-time booking updates
    const unsubscribeBookings = BookingService.subscribeToBookings(
      currentUser?.uid, 
      'employee', 
      (updatedBookings) => {
        setCurrentBookings(updatedBookings);
      }
    );

    return () => {
      unsubscribeRooms();
      unsubscribeBookings();
    };
  };

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Load rooms with real-time status
      const allRooms = await RoomService.getAllRooms();
      setRooms(allRooms);

      // Load current bookings for the user's team
      if (currentUser?.uid) {
        const userBookings = await BookingService.getUserBookings(currentUser.uid, 'employee');
        setCurrentBookings(userBookings);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to load data. Please try again.');
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'available':
        return '#10b981'; // Green
      case 'occupied':
        return '#ef4444'; // Red
      case 'maintenance':
        return '#f59e0b'; // Yellow
      case 'reserved':
        return '#8b5cf6'; // Purple
      default:
        return '#6b7280'; // Gray
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'available':
        return 'Available';
      case 'occupied':
        return 'Occupied';
      case 'maintenance':
        return 'Maintenance';
      case 'reserved':
        return 'Reserved';
      default:
        return 'Unknown';
    }
  };

  const getCurrentBooking = (roomId) => {
    const now = new Date();
    return currentBookings.find(booking => 
      booking.roomId === roomId && 
      booking.status === 'confirmed' &&
      new Date(booking.startTime) <= now && 
      new Date(booking.endTime) >= now
    );
  };

  const renderRoom = ({ item }) => {
    const currentBooking = getCurrentBooking(item.id);
    
  return (
      <View style={styles.roomCard}>
        <View style={styles.roomHeader}>
          <Text style={styles.roomName}>{item.name}</Text>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
            <Text style={styles.statusText}>{getStatusText(item.status)}</Text>
          </View>
        </View>

        <View style={styles.roomDetails}>
          <Text style={styles.roomCapacity}>Capacity: {item.capacity} people</Text>
          <Text style={styles.roomLayout}>Layout: {item.seatingLayout || 'Standard'}</Text>
          {item.features && item.features.length > 0 && (
            <Text style={styles.roomFeatures}>
              Features: {item.features.join(', ')}
            </Text>
          )}
        </View>

        {currentBooking && (
          <View style={styles.bookingInfo}>
            <Text style={styles.bookingLabel}>Currently booked by:</Text>
            <Text style={styles.bookingTeam}>{currentBooking.teamName}</Text>
            <Text style={styles.bookingTime}>
              {new Date(currentBooking.startTime).toLocaleTimeString([], { 
                hour: '2-digit', 
                minute: '2-digit' 
              })} - {new Date(currentBooking.endTime).toLocaleTimeString([], { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}
            </Text>
          </View>
        )}
      </View>
    );
  };

  const renderBooking = ({ item }) => (
    <View style={styles.bookingCard}>
      <View style={styles.bookingHeader}>
        <Text style={styles.bookingRoom}>{item.roomName}</Text>
        <Text style={styles.bookingDate}>
          {new Date(item.date).toLocaleDateString()}
        </Text>
      </View>
      <Text style={styles.bookingTeam}>{item.teamName}</Text>
      <Text style={styles.bookingTime}>
        {new Date(item.startTime).toLocaleTimeString([], { 
          hour: '2-digit', 
          minute: '2-digit' 
        })} - {new Date(item.endTime).toLocaleTimeString([], { 
          hour: '2-digit', 
          minute: '2-digit' 
        })}
      </Text>
      <View style={[styles.bookingStatus, { backgroundColor: getStatusColor(item.status) }]}>
        <Text style={styles.bookingStatusText}>{item.status}</Text>
      </View>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading room information...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome back, {userProfile?.firstName || 'Employee'}!</Text>
        <Text style={styles.subtitle}>Here's what's happening today</Text>
      </View>

      <FlatList
        data={[]}
        renderItem={() => null}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListHeaderComponent={() => (
          <>
            {/* Room Status Overview */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Room Status</Text>
              <View style={styles.roomsContainer}>
                {rooms.map((room) => (
                  <View key={room.id} style={styles.roomCard}>
                    <View style={styles.roomHeader}>
                      <Text style={styles.roomName}>{room.name}</Text>
                      <View style={[styles.statusBadge, { backgroundColor: getStatusColor(room.status) }]}>
                        <Text style={styles.statusText}>{getStatusText(room.status)}</Text>
                      </View>
                    </View>

                    <View style={styles.roomDetails}>
                      <Text style={styles.roomCapacity}>Capacity: {room.capacity} people</Text>
                      <Text style={styles.roomLayout}>Layout: {room.seatingLayout || 'Standard'}</Text>
                      {room.features && room.features.length > 0 && (
                        <Text style={styles.roomFeatures}>
                          Features: {room.features.join(', ')}
                        </Text>
                      )}
                    </View>

                    {getCurrentBooking(room.id) && (
                      <View style={styles.bookingInfo}>
                        <Text style={styles.bookingLabel}>Currently booked by:</Text>
                        <Text style={styles.bookingTeam}>{getCurrentBooking(room.id).teamName}</Text>
                        <Text style={styles.bookingTime}>
                          {new Date(getCurrentBooking(room.id).startTime).toLocaleTimeString([], { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })} - {new Date(getCurrentBooking(room.id).endTime).toLocaleTimeString([], { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </Text>
                      </View>
                    )}
                  </View>
                ))}
              </View>
            </View>

            {/* Current Bookings */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Today's Bookings</Text>
              {currentBookings.length === 0 ? (
                <View style={styles.emptyContainer}>
                  <Text style={styles.emptyText}>No bookings today</Text>
                  <Text style={styles.emptySubtext}>All rooms are available</Text>
                </View>
              ) : (
                <View style={styles.bookingsContainer}>
                  {currentBookings.map((booking) => (
                    <View key={booking.id} style={styles.bookingCard}>
                      <View style={styles.bookingHeader}>
                        <Text style={styles.bookingRoom}>{booking.roomName}</Text>
                        <Text style={styles.bookingDate}>
                          {new Date(booking.date).toLocaleDateString()}
                        </Text>
                      </View>
                      <Text style={styles.bookingTeam}>{booking.teamName}</Text>
                      <Text style={styles.bookingTime}>
                        {new Date(booking.startTime).toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })} - {new Date(booking.endTime).toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </Text>
                      <View style={[styles.bookingStatus, { backgroundColor: getStatusColor(booking.status) }]}>
                        <Text style={styles.bookingStatusText}>{booking.status}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              )}
            </View>
          </>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    padding: 20,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
  },
  section: {
    margin: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 16,
  },
  roomsContainer: {
    gap: 12,
  },
  roomCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  roomHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  roomName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  statusText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  roomDetails: {
    marginBottom: 12,
  },
  roomCapacity: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 4,
  },
  roomLayout: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 4,
  },
  roomFeatures: {
    fontSize: 14,
    color: '#64748b',
    fontStyle: 'italic',
  },
  bookingInfo: {
    backgroundColor: '#f1f5f9',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#3b82f6',
  },
  bookingLabel: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 4,
  },
  bookingTeam: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 2,
  },
  bookingTime: {
    fontSize: 12,
    color: '#64748b',
  },
  bookingsContainer: {
    gap: 12,
  },
  bookingCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  bookingRoom: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  bookingDate: {
    fontSize: 12,
    color: '#64748b',
  },
  bookingTeam: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 4,
  },
  bookingTime: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 8,
  },
  bookingStatus: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  bookingStatusText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 40,
    backgroundColor: '#ffffff',
    borderRadius: 12,
  },
  emptyText: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 4,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#94a3b8',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#64748b',
  },
});

export default EmployeeHomeScreen;