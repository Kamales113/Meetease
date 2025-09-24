import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  ScrollView,
  ActivityIndicator,
  FlatList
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
      { id: 'room1', name: 'Conference Room A', capacity: 8, seatingLayout: 'U-shaped', features: ['projector'] },
      { id: 'room2', name: 'Meeting Room B', capacity: 4, seatingLayout: 'Boardroom', features: ['whiteboard'] }
    ],
    getAvailableRooms: async () => [
      { id: 'room1', name: 'Conference Room A', capacity: 8, seatingLayout: 'U-shaped', features: ['projector'] }
    ]
  };
}

try {
  BookingService = require('../../services/BookingService').default;
} catch (error) {
  console.warn('BookingService not found, using fallback');
  BookingService = {
    createBooking: async (bookingData) => {
      console.log('Mock booking created:', bookingData);
      return 'mock-booking-id';
    }
  };
}

const BookRoomScreen = ({ navigation }) => {
  const { currentUser, userProfile } = useAuth();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [teamName, setTeamName] = useState('');
  const [teamMembers, setTeamMembers] = useState([]);
  const [availableRooms, setAvailableRooms] = useState([]);

  useEffect(() => {
    loadRooms();
  }, []);

  useEffect(() => {
    if (step === 2 && selectedDate && startTime && endTime) {
      checkAvailability();
    }
  }, [step, selectedDate, startTime, endTime]);

  const loadRooms = async () => {
    try {
      setLoading(true);
      const allRooms = await RoomService.getAllRooms();
      setRooms(allRooms);
    } catch (error) {
      Alert.alert('Error', 'Failed to load rooms. Please try again.');
      console.error('Error loading rooms:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkAvailability = async () => {
    try {
      setLoading(true);
      const available = await RoomService.getAvailableRooms(
        selectedDate,
        startTime,
        endTime
      );
      setAvailableRooms(available);
    } catch (error) {
      Alert.alert('Error', 'Failed to check availability. Please try again.');
      console.error('Error checking availability:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (!selectedDate || !startTime || !endTime) {
        Alert.alert('Error', 'Please fill in all fields');
        return;
      }
      
      // Validate time format and logic
      const start = new Date(`2000-01-01 ${startTime}`);
      const end = new Date(`2000-01-01 ${endTime}`);
      
      if (start >= end) {
        Alert.alert('Error', 'End time must be after start time');
        return;
      }
      
      setStep(2);
    } else if (step === 2) {
      if (!selectedRoom) {
        Alert.alert('Error', 'Please select a room');
        return;
      }
      setStep(3);
    }
  };

  const handlePreviousStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleCreateBooking = async () => {
    if (!teamName.trim()) {
      Alert.alert('Error', 'Please enter a team name');
      return;
    }

    try {
      setLoading(true);

      // Create booking data
      const bookingData = {
        roomId: selectedRoom.id,
        roomName: selectedRoom.name,
        date: selectedDate,
        startTime: new Date(`${selectedDate.toISOString().split('T')[0]} ${startTime}`),
        endTime: new Date(`${selectedDate.toISOString().split('T')[0]} ${endTime}`),
        teamName: teamName,
        teamMembers: teamMembers,
        bookedBy: currentUser.uid,
        bookedByName: userProfile?.displayName || userProfile?.firstName,
        purpose: '',
        attendees: teamMembers.length,
        status: 'confirmed'
      };

      // Create the booking
      const bookingId = await BookingService.createBooking(bookingData);

      Alert.alert(
        'Booking Successful',
        `Room ${selectedRoom.name} has been booked for ${teamName} on ${selectedDate.toLocaleDateString()} from ${startTime} to ${endTime}. Team members will be notified automatically.`,
        [
          {
            text: 'OK',
            onPress: () => {
              // Reset form and go back to first step
              setStep(1);
              setSelectedRoom(null);
              setTeamName('');
              setTeamMembers([]);
              setStartTime('');
              setEndTime('');
              setSelectedDate(new Date());
              navigation.navigate('MyBookings');
            }
          }
        ]
      );

    } catch (error) {
      Alert.alert('Error', 'Failed to create booking. Please try again.');
      console.error('Error creating booking:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderStep1 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Step 1: Select Date and Time</Text>
      
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Date</Text>
        <TouchableOpacity
          style={styles.dateButton}
          onPress={() => {
            // TODO: Implement date picker
            Alert.alert('Date Picker', 'Date picker will be implemented here');
          }}
        >
          <Text style={styles.dateButtonText}>
            {selectedDate.toLocaleDateString()}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Start Time</Text>
        <TextInput
          style={styles.input}
          placeholder="09:00"
          value={startTime}
          onChangeText={setStartTime}
          keyboardType="numeric"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>End Time</Text>
        <TextInput
          style={styles.input}
          placeholder="10:30"
          value={endTime}
          onChangeText={setEndTime}
          keyboardType="numeric"
        />
      </View>
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Step 2: Select Available Room</Text>
      
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#3b82f6" />
          <Text style={styles.loadingText}>Checking availability...</Text>
        </View>
      ) : availableRooms.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No rooms available for selected time</Text>
          <Text style={styles.emptySubtext}>Try a different time or date</Text>
        </View>
      ) : (
        <FlatList
          data={availableRooms}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.roomCard,
                selectedRoom?.id === item.id && styles.selectedRoomCard
              ]}
              onPress={() => setSelectedRoom(item)}
            >
              <Text style={styles.roomName}>{item.name}</Text>
              <Text style={styles.roomCapacity}>Capacity: {item.capacity} people</Text>
              <Text style={styles.roomLayout}>Layout: {item.seatingLayout || 'Standard'}</Text>
              {item.features && item.features.length > 0 && (
                <Text style={styles.roomFeatures}>
                  Features: {item.features.join(', ')}
                </Text>
              )}
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );

  const renderStep3 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepTitle}>Step 3: Team Information</Text>
      
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Team Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter team name"
          value={teamName}
          onChangeText={setTeamName}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Team Members (Optional)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Enter team member emails separated by commas"
          value={teamMembers.join(', ')}
          onChangeText={(text) => setTeamMembers(text.split(',').map(email => email.trim()).filter(email => email))}
          multiline
          numberOfLines={3}
        />
      </View>

      <View style={styles.bookingSummary}>
        <Text style={styles.summaryTitle}>Booking Summary</Text>
        <Text style={styles.summaryText}>Room: {selectedRoom?.name}</Text>
        <Text style={styles.summaryText}>Date: {selectedDate.toLocaleDateString()}</Text>
        <Text style={styles.summaryText}>Time: {startTime} - {endTime}</Text>
        <Text style={styles.summaryText}>Team: {teamName}</Text>
        <Text style={styles.summaryText}>Members: {teamMembers.length}</Text>
      </View>
    </View>
  );

  const renderCurrentStep = () => {
    switch (step) {
      case 1:
        return renderStep1();
      case 2:
        return renderStep2();
      case 3:
        return renderStep3();
      default:
        return renderStep1();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Book a Room</Text>
        <Text style={styles.subtitle}>Step {step} of 3</Text>
      </View>

      <ScrollView style={styles.content}>
        {renderCurrentStep()}
      </ScrollView>

      <View style={styles.footer}>
        {step > 1 && (
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={handlePreviousStep}
            disabled={loading}
          >
            <Text style={styles.secondaryButtonText}>Previous</Text>
          </TouchableOpacity>
        )}

        {step < 3 ? (
          <TouchableOpacity
            style={[styles.primaryButton, loading && styles.disabledButton]}
            onPress={handleNextStep}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.primaryButtonText}>Next</Text>
            )}
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.primaryButton, loading && styles.disabledButton]}
            onPress={handleCreateBooking}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.primaryButtonText}>Create Booking</Text>
            )}
          </TouchableOpacity>
        )}
      </View>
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
  content: {
    flex: 1,
    padding: 20,
  },
  stepContainer: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#1f2937',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  dateButton: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    padding: 16,
  },
  dateButtonText: {
    fontSize: 16,
    color: '#1f2937',
  },
  roomCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  selectedRoomCard: {
    borderColor: '#3b82f6',
    backgroundColor: '#eff6ff',
  },
  roomName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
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
  bookingSummary: {
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 12,
  },
  summaryText: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 4,
  },
  loadingContainer: {
    alignItems: 'center',
    padding: 40,
  },
  loadingText: {
    fontSize: 16,
    color: '#64748b',
    marginTop: 12,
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
  footer: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    gap: 12,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: '#3b82f6',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButtonText: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '600',
  },
  disabledButton: {
    backgroundColor: '#9ca3af',
  },
});

export default BookRoomScreen; 