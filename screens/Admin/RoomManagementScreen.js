import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, SafeAreaView, RefreshControl, Alert, TextInput, Modal } from 'react-native';

const RoomManagementScreen = ({ navigation }) => {
  const [rooms, setRooms] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    capacity: '',
    seatingLayout: '',
  });

  // Mock data - replace with Firebase Firestore query
  const mockRooms = [
    { 
      id: 'room1', 
      name: 'Conference Room A', 
      capacity: 8, 
      status: 'available',
      seatingLayout: 'U-shaped',
      imageUrl: null,
    },
    { 
      id: 'room2', 
      name: 'Meeting Room B', 
      capacity: 4, 
      status: 'occupied',
      seatingLayout: 'Boardroom',
      imageUrl: null,
    },
    { 
      id: 'room3', 
      name: 'Huddle Space C', 
      capacity: 6, 
      status: 'available',
      seatingLayout: 'Round table',
      imageUrl: null,
    },
    { 
      id: 'room4', 
      name: 'Training Room D', 
      capacity: 12, 
      status: 'available',
      seatingLayout: 'Classroom',
      imageUrl: null,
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

  const handleAddRoom = () => {
    setEditingRoom(null);
    setFormData({ name: '', capacity: '', seatingLayout: '' });
    setModalVisible(true);
  };

  const handleEditRoom = (room) => {
    setEditingRoom(room);
    setFormData({
      name: room.name,
      capacity: room.capacity.toString(),
      seatingLayout: room.seatingLayout,
    });
    setModalVisible(true);
  };

  const handleDeleteRoom = (room) => {
    Alert.alert(
      'Delete Room',
      `Are you sure you want to delete ${room.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              // TODO: Implement Firebase Firestore room deletion
              // await deleteDoc(doc(db, 'rooms', room.id));

              // Simulate API call
              setTimeout(() => {
                const updatedRooms = rooms.filter(r => r.id !== room.id);
                setRooms(updatedRooms);
                Alert.alert('Success', 'Room deleted successfully');
              }, 1000);

            } catch (error) {
              Alert.alert('Error', 'Failed to delete room. Please try again.');
            }
          },
        },
      ]
    );
  };

  const handleSaveRoom = async () => {
    if (!formData.name.trim() || !formData.capacity.trim() || !formData.seatingLayout.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    const capacity = parseInt(formData.capacity);
    if (isNaN(capacity) || capacity <= 0) {
      Alert.alert('Error', 'Please enter a valid capacity');
      return;
    }

    try {
      if (editingRoom) {
        // TODO: Implement Firebase Firestore room update
        // await updateDoc(doc(db, 'rooms', editingRoom.id), {
        //   name: formData.name.trim(),
        //   capacity,
        //   seatingLayout: formData.seatingLayout.trim(),
        // });

        // Simulate API call
        setTimeout(() => {
          const updatedRooms = rooms.map(room =>
            room.id === editingRoom.id
              ? { ...room, name: formData.name.trim(), capacity, seatingLayout: formData.seatingLayout.trim() }
              : room
          );
          setRooms(updatedRooms);
          setModalVisible(false);
          Alert.alert('Success', 'Room updated successfully');
        }, 1000);

      } else {
        // TODO: Implement Firebase Firestore room creation
        // const newRoom = {
        //   name: formData.name.trim(),
        //   capacity,
        //   seatingLayout: formData.seatingLayout.trim(),
        //   status: 'available',
        //   imageUrl: null,
        // };
        // await addDoc(collection(db, 'rooms'), newRoom);

        // Simulate API call
        setTimeout(() => {
          const newRoom = {
            id: `room${Date.now()}`,
            name: formData.name.trim(),
            capacity,
            seatingLayout: formData.seatingLayout.trim(),
            status: 'available',
            imageUrl: null,
          };
          setRooms([...rooms, newRoom]);
          setModalVisible(false);
          Alert.alert('Success', 'Room added successfully');
        }, 1000);
      }

    } catch (error) {
      Alert.alert('Error', 'Failed to save room. Please try again.');
    }
  };

  const getStatusColor = (status) => {
    return status === 'available' ? '#10b981' : '#ef4444';
  };

  const getStatusText = (status) => {
    return status === 'available' ? 'Available' : 'Occupied';
  };

  const renderRoom = ({ item }) => (
    <View style={styles.roomCard}>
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

      <View style={styles.roomActions}>
        <TouchableOpacity 
          style={styles.editButton}
          onPress={() => handleEditRoom(item)}
        >
          <Text style={styles.editButtonText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.deleteButton}
          onPress={() => handleDeleteRoom(item)}
        >
          <Text style={styles.deleteButtonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Room Management</Text>
        <Text style={styles.subtitle}>Manage meeting rooms and their settings</Text>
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

      <TouchableOpacity style={styles.addButton} onPress={handleAddRoom}>
        <Text style={styles.addButtonText}>+ Add New Room</Text>
      </TouchableOpacity>

      {/* Add/Edit Room Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {editingRoom ? 'Edit Room' : 'Add New Room'}
            </Text>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Room Name *</Text>
              <TextInput
                style={styles.input}
                value={formData.name}
                onChangeText={(text) => setFormData({ ...formData, name: text })}
                placeholder="Enter room name"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Capacity *</Text>
              <TextInput
                style={styles.input}
                value={formData.capacity}
                onChangeText={(text) => setFormData({ ...formData, capacity: text })}
                placeholder="Enter capacity"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Seating Layout *</Text>
              <TextInput
                style={styles.input}
                value={formData.seatingLayout}
                onChangeText={(text) => setFormData({ ...formData, seatingLayout: text })}
                placeholder="e.g., U-shaped, Boardroom, Round table"
              />
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.saveButton}
                onPress={handleSaveRoom}
              >
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    paddingBottom: 100,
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
  roomActions: {
    flexDirection: 'row',
    gap: 8,
  },
  editButton: {
    backgroundColor: '#3b82f6',
    padding: 8,
    borderRadius: 6,
    flex: 1,
    alignItems: 'center',
  },
  editButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
  },
  deleteButton: {
    backgroundColor: '#ef4444',
    padding: 8,
    borderRadius: 6,
    flex: 1,
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
  },
  addButton: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#10b981',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    width: '90%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#10b981',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default RoomManagementScreen; 