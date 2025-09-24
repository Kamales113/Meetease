import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Platform,
  ActivityIndicator,
} from 'react-native';

export default function TeamLeadDashboard({ navigation }) {
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Mock data for team analytics
  const teamStats = {
    totalBookings: 24,
    activeMembers: 8,
    roomUtilization: 78,
    upcomingMeetings: 6,
  };

  // Mock data for team bookings
  const teamBookings = [
    {
      id: '1',
      room: 'Innovation Hub',
      bookedBy: 'John Doe',
      date: 'Today',
      time: '10:00 - 11:00',
      attendees: 5,
      status: 'confirmed',
    },
    {
      id: '2',
      room: 'Collaboration Space',
      bookedBy: 'Jane Smith',
      date: 'Today',
      time: '14:00 - 15:30',
      attendees: 8,
      status: 'confirmed',
    },
    {
      id: '3',
      room: 'Focus Room',
      bookedBy: 'Mike Johnson',
      date: 'Tomorrow',
      time: '09:00 - 10:00',
      attendees: 3,
      status: 'pending',
    },
  ];

  // Mock data for team members
  const teamMembers = [
    { id: '1', name: 'John Doe', bookings: 5, status: 'active' },
    { id: '2', name: 'Jane Smith', bookings: 3, status: 'active' },
    { id: '3', name: 'Mike Johnson', bookings: 7, status: 'active' },
    { id: '4', name: 'Sarah Wilson', bookings: 2, status: 'inactive' },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return { backgroundColor: '#bbf7d0', color: '#166534' };
      case 'pending':
        return { backgroundColor: '#fef9c3', color: '#854d0e' };
      default:
        return { backgroundColor: '#f3f4f6', color: '#374151' };
    }
  };

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f0fdfa' }}>
      {/* Header */}
      <View style={styles.headerWrapper}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.headerTitle}>Team Dashboard</Text>
            <Text style={styles.headerSubtitle}>Acme Corp • Team Lead</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity style={styles.headerIconBtn}>
              <Text style={{ fontSize: 22 }}>🔔</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerIconBtn}>
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarText}>JD</Text>
              </View>
              <Text style={{ fontSize: 18, marginLeft: 4 }}>👤</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.bodyWrapper}>
        {/* Stats Overview */}
        <Animated.View style={[styles.section, { opacity: fadeAnim, transform: [{ translateY: fadeAnim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }]}> 
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Team Overview</Text>
            <View style={styles.pickerWrapper}>
              <TouchableOpacity
                style={[styles.pickerBtn, selectedPeriod === 'week' && styles.pickerBtnActive]}
                onPress={() => setSelectedPeriod('week')}
              >
                <Text style={styles.pickerBtnText}>This Week</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.pickerBtn, selectedPeriod === 'month' && styles.pickerBtnActive]}
                onPress={() => setSelectedPeriod('month')}
              >
                <Text style={styles.pickerBtnText}>This Month</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.pickerBtn, selectedPeriod === 'quarter' && styles.pickerBtnActive]}
                onPress={() => setSelectedPeriod('quarter')}
              >
                <Text style={styles.pickerBtnText}>This Quarter</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Bookings</Text>
              <Text style={styles.statValue}>{teamStats.totalBookings}</Text>
              <Text style={styles.statIcon}>📅</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Active Team</Text>
              <Text style={styles.statValue}>{teamStats.activeMembers}</Text>
              <Text style={styles.statIcon}>👥</Text>
            </View>
          </View>

          <View style={styles.utilCard}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}>
              <Text style={{ fontSize: 16, marginRight: 6 }}>📈</Text>
              <Text style={styles.utilLabel}>Room Utilization</Text>
              <Text style={styles.utilValue}>{teamStats.roomUtilization}%</Text>
            </View>
            <View style={styles.progressBarBg}>
              <View style={[styles.progressBarFill, { width: `${teamStats.roomUtilization}%` }]} />
            </View>
          </View>
        </Animated.View>

        {/* Quick Actions */}
        <Animated.View style={[styles.section, { opacity: fadeAnim, transform: [{ translateY: fadeAnim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }]}> 
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsRow}>
            <TouchableOpacity style={styles.quickActionBtn}>
              <Text style={styles.quickActionIcon}>➕</Text>
              <Text style={styles.quickActionText}>Team Meeting</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionBtnOutline}>
              <Text style={styles.quickActionIcon}>📊</Text>
              <Text style={styles.quickActionText}>Analytics</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Team Bookings */}
        <Animated.View style={[styles.section, { opacity: fadeAnim, transform: [{ translateY: fadeAnim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }]}> 
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Team Bookings</Text>
            <TouchableOpacity style={styles.headerIconBtn}>
              <Text style={{ fontSize: 18 }}>🔍</Text>
            </TouchableOpacity>
          </View>
          {teamBookings.map((booking, idx) => (
            <View key={booking.id} style={styles.bookingCard}>
              <View style={styles.bookingRow}>
                <View style={styles.bookingIconWrapper}>
                  <Text style={{ fontSize: 18 }}>📅</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.bookingRoom}>{booking.room}</Text>
                  <Text style={styles.bookingBy}>Booked by {booking.bookedBy}</Text>
                </View>
                <View style={[styles.bookingStatus, getStatusColor(booking.status)]}>
                  <Text style={{ fontSize: 12, fontWeight: 'bold', color: getStatusColor(booking.status).color }}>{booking.status}</Text>
                </View>
              </View>
              <View style={styles.bookingDetailsRow}>
                <Text style={styles.bookingDetail}><Text style={{ fontSize: 14 }}>⏰</Text> {booking.date} • {booking.time}</Text>
                <Text style={styles.bookingDetail}><Text style={{ fontSize: 14 }}>👥</Text> {booking.attendees}</Text>
              </View>
            </View>
          ))}
        </Animated.View>

        {/* Team Members */}
        <Animated.View style={[styles.section, { opacity: fadeAnim, transform: [{ translateY: fadeAnim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }]}> 
          <Text style={styles.sectionTitle}>Team Members</Text>
          {teamMembers.map((member, idx) => (
            <View key={member.id} style={styles.memberCard}>
              <View style={styles.memberRow}>
                <View style={styles.avatarCircleSm}>
                  <Text style={styles.avatarTextSm}>{member.name.split(' ').map(n => n[0]).join('')}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.memberName}>{member.name}</Text>
                  <Text style={styles.memberBookings}>{member.bookings} bookings this week</Text>
                </View>
                <View style={[styles.memberStatus, { backgroundColor: member.status === 'active' ? '#a7f3d0' : '#e5e7eb' }] }>
                  <Text style={{ fontSize: 12, color: member.status === 'active' ? '#166534' : '#6b7280' }}>{member.status}</Text>
                </View>
              </View>
            </View>
          ))}
        </Animated.View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  headerWrapper: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    paddingTop: Platform.OS === 'ios' ? 56 : 36,
    paddingBottom: 8,
    paddingHorizontal: 24,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#23272f',
  },
  headerSubtitle: {
    color: '#6b7280',
    fontSize: 14,
    marginTop: 2,
  },
  headerIconBtn: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: '#f0fdfa',
    marginLeft: 8,
  },
  avatarCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#5eead4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  bodyWrapper: {
    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 32,
  },
  section: {
    marginBottom: 28,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#23272f',
  },
  pickerWrapper: {
    flexDirection: 'row',
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    overflow: 'hidden',
  },
  pickerBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  pickerBtnActive: {
    backgroundColor: '#5eead4',
  },
  pickerBtnText: {
    color: '#23272f',
    fontSize: 13,
    fontWeight: '500',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#f0fdfa',
    borderRadius: 12,
    padding: 16,
    marginRight: 8,
    alignItems: 'center',
  },
  statLabel: {
    color: '#6b7280',
    fontSize: 13,
    marginBottom: 2,
  },
  statValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#23272f',
    marginBottom: 2,
  },
  statIcon: {
    fontSize: 22,
  },
  utilCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginTop: 6,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  utilLabel: {
    color: '#23272f',
    fontSize: 15,
    fontWeight: '500',
    marginRight: 8,
  },
  utilValue: {
    color: '#23272f',
    fontSize: 15,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  progressBarBg: {
    width: '100%',
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: 8,
    backgroundColor: '#5eead4',
    borderRadius: 4,
  },
  quickActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  quickActionBtn: {
    flex: 1,
    backgroundColor: '#5eead4',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginRight: 8,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  quickActionBtnOutline: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#5eead4',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  quickActionIcon: {
    fontSize: 18,
    marginRight: 6,
  },
  quickActionText: {
    color: '#23272f',
    fontSize: 15,
    fontWeight: '500',
  },
  bookingCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  bookingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  bookingIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#ccfbf1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  bookingRoom: {
    fontWeight: '600',
    color: '#23272f',
    fontSize: 15,
  },
  bookingBy: {
    color: '#6b7280',
    fontSize: 13,
  },
  bookingStatus: {
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  bookingDetailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  bookingDetail: {
    color: '#6b7280',
    fontSize: 13,
  },
  memberCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircleSm: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#67e8f9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  avatarTextSm: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  memberName: {
    fontWeight: '500',
    color: '#23272f',
    fontSize: 15,
  },
  memberBookings: {
    color: '#6b7280',
    fontSize: 13,
  },
  memberStatus: {
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
}); 