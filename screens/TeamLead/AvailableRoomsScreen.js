import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, SafeAreaView, RefreshControl } from 'react-native';

const AvailableRoomsScreen = ({ navigation }) => {
  const [rooms, setRooms] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  // Mock data - replace with Firebase Firestore query
  const mockRooms = [
    { 
      id: 'room1', 
      name: 'Conference Room A', 
      capacity: 8, 
      status: 'available',
      imageUrl: null,
      seatingLayout: 'U-shaped',
      currentBooking: null
    },
    { 
      id: 'room2', 
      name: 'Meeting Room B', 
      capacity: 4, 
      status: 'occupied',
      imageUrl: null,
      seatingLayout: 'Boardroom',
      currentBooking: {
        teamName: 'Design Team',
        startTime: '10:00 AM',
        endTime: '11:30 AM'
      }
    },
    { 
      id: 'room3', 
      name: 'Huddle Space C', 
      capacity: 6, 
      status: 'available',
      imageUrl: null,
      seatingLayout: 'Round table',
      currentBooking: null
    },
    { 
      id: 'room4', 
      name: 'Training Room D', 
      capacity: 12, 
      status: 'available',
      imageUrl: null,
      seatingLayout: 'Classroom',
      currentBooking: null
    },
  ];

  useEffect(() => {
    loadRooms();
  }, []);

  const loadRooms = async () => {
    // TODO: Implement Firebase Firestore query for rooms
    // const querySnapshot = await getDocs(collection(db, 'rooms'));
    // const roomsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    
    setRooms(mockRooms);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadRooms();
    setRefreshing(false);
  };

  const handleRoomPress = (room) => {
    if (room.status === 'available') {
      navigation.navigate('BookRoom', { room });
    }
  };

  const getStatusColor = (status) => {
    return status === 'available' ? '#10b981' : '#ef4444';
  };

  const getStatusText = (status) => {
    return status === 'available' ? 'Available' : 'Occupied';
  };

  const renderRoom = ({ item }) => (
    <TouchableOpacity 
      style={[styles.roomCard, item.status === 'occupied' && styles.roomCardOccupied]}
      onPress={() => handleRoomPress(item)}
      disabled={item.status === 'occupied'}
    >
      <View style={styles.roomHeader}>
        <Text style={styles.roomName}>{item.name}</Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
          <Text style={styles.statusText}>{getStatusText(item.status)}</Text>
        </View>
      </View>

      <View style={styles.roomDetails}>
        <Text style={styles.roomCapacity}>Capacity: {item.capacity} people</Text>
        <Text style={styles.roomLayout}>Layout: {item.seatingLayout}</Text>
      </View>

      {item.status === 'occupied' && item.currentBooking && (
        <View style={styles.bookingInfo}>
          <Text style={styles.bookingLabel}>Currently booked by:</Text>
          <Text style={styles.bookingTeam}>{item.currentBooking.teamName}</Text>
          <Text style={styles.bookingTime}>
            {item.currentBooking.startTime} - {item.currentBooking.endTime}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Available Rooms</Text>
        <Text style={styles.subtitle}>Tap on an available room to book it</Text>
      </View>

      <FlatList
        data={rooms}
        renderItem={renderRoom}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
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
  listContainer: {
    padding: 20,
    paddingTop: 10,
  },
  roomCard: {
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
  roomCardOccupied: {
    opacity: 0.7,
  },
  roomHeader: {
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
  roomDetails: {
    gap: 4,
    marginBottom: 12,
  },
  roomCapacity: {
    fontSize: 14,
    color: '#64748b',
  },
  roomLayout: {
    fontSize: 14,
    color: '#64748b',
  },
  bookingInfo: {
    backgroundColor: '#fef2f2',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#ef4444',
  },
  bookingLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#991b1b',
    marginBottom: 4,
  },
  bookingTeam: {
    fontSize: 14,
    fontWeight: '600',
    color: '#991b1b',
    marginBottom: 2,
  },
  bookingTime: {
    fontSize: 12,
    color: '#991b1b',
  },
});

export default AvailableRoomsScreen; 