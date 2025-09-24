import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, SafeAreaView, RefreshControl, Alert } from 'react-native';

const MyBookingsScreen = ({ navigation }) => {
  const [bookings, setBookings] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  // Mock data - replace with Firebase Firestore query
  const mockBookings = [
    {
      id: 'booking1',
      roomId: 'room1',
      roomName: 'Conference Room A',
      teamName: 'Development Team',
      startTime: '10:00',
      endTime: '11:30',
      date: '2024-01-15',
      status: 'active',
      createdAt: '2024-01-14T09:00:00Z',
    },
    {
      id: 'booking2',
      roomId: 'room3',
      roomName: 'Huddle Space C',
      teamName: 'Design Team',
      startTime: '14:00',
      endTime: '15:00',
      date: '2024-01-16',
      status: 'active',
      createdAt: '2024-01-14T10:30:00Z',
    },
    {
      id: 'booking3',
      roomId: 'room2',
      roomName: 'Meeting Room B',
      teamName: 'QA Team',
      startTime: '09:00',
      endTime: '10:00',
      date: '2024-01-14',
      status: 'cancelled',
      createdAt: '2024-01-13T16:00:00Z',
    },
  ];

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    // TODO: Implement Firebase Firestore query for user's bookings
    // const user = auth.currentUser;
    // const q = query(
    //   collection(db, 'bookings'),
    //   where('userId', '==', user.uid),
    //   orderBy('createdAt', 'desc')
    // );
    // const querySnapshot = await getDocs(q);
    // const bookingsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    
    setBookings(mockBookings);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadBookings();
    setRefreshing(false);
  };

  const handleCancelBooking = (booking) => {
    Alert.alert(
      'Cancel Booking',
      `Are you sure you want to cancel the booking for ${booking.roomName}?`,
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: async () => {
            try {
              // TODO: Implement Firebase Firestore booking cancellation
              // await updateDoc(doc(db, 'bookings', booking.id), {
              //   status: 'cancelled',
              //   cancelledAt: serverTimestamp(),
              // });
              
              // Update room status to available
              // await updateDoc(doc(db, 'rooms', booking.roomId), {
              //   status: 'available',
              //   currentBooking: null,
              // });

              // Simulate API call
              setTimeout(() => {
                const updatedBookings = bookings.map(b => 
                  b.id === booking.id ? { ...b, status: 'cancelled' } : b
                );
                setBookings(updatedBookings);
                Alert.alert('Success', 'Booking cancelled successfully');
              }, 1000);

            } catch (error) {
              Alert.alert('Error', 'Failed to cancel booking. Please try again.');
            }
          },
        },
      ]
    );
  };

  const getStatusColor = (status) => {
    return status === 'active' ? '#10b981' : '#ef4444';
  };

  const getStatusText = (status) => {
    return status === 'active' ? 'Active' : 'Cancelled';
  };

  const isBookingPast = (date, time) => {
    const bookingDateTime = new Date(`${date}T${time}:00`);
    const now = new Date();
    return bookingDateTime < now;
  };

  const renderBooking = ({ item }) => {
    const isPast = isBookingPast(item.date, item.startTime);
    
    return (
      <View style={[styles.bookingCard, isPast && styles.bookingCardPast]}>
        <View style={styles.bookingHeader}>
          <Text style={styles.roomName}>{item.roomName}</Text>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
            <Text style={styles.statusText}>{getStatusText(item.status)}</Text>
          </View>
        </View>

        <View style={styles.bookingDetails}>
          <Text style={styles.teamName}>Team: {item.teamName}</Text>
          <Text style={styles.bookingTime}>
            {item.date} • {item.startTime} - {item.endTime}
          </Text>
        </View>

        {item.status === 'active' && !isPast && (
          <TouchableOpacity 
            style={styles.cancelButton}
            onPress={() => handleCancelBooking(item)}
          >
            <Text style={styles.cancelButtonText}>Cancel Booking</Text>
          </TouchableOpacity>
        )}

        {isPast && (
          <Text style={styles.pastBookingText}>This booking has passed</Text>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Bookings</Text>
        <Text style={styles.subtitle}>Manage your room bookings</Text>
      </View>

      {bookings.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No bookings found</Text>
          <Text style={styles.emptySubtext}>Your bookings will appear here</Text>
        </View>
      ) : (
        <FlatList
          data={bookings}
          renderItem={renderBooking}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          showsVerticalScrollIndicator={false}
        />
      )}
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
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#64748b',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#94a3b8',
    textAlign: 'center',
  },
  listContainer: {
    padding: 20,
    paddingTop: 10,
  },
  bookingCard: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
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
  bookingCardPast: {
    opacity: 0.7,
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  roomName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    flex: 1,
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
  bookingDetails: {
    gap: 4,
    marginBottom: 12,
  },
  teamName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#374151',
  },
  bookingTime: {
    fontSize: 14,
    color: '#64748b',
  },
  cancelButton: {
    backgroundColor: '#ef4444',
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
  },
  pastBookingText: {
    fontSize: 12,
    color: '#94a3b8',
    fontStyle: 'italic',
  },
});

export default MyBookingsScreen; 