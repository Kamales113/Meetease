import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, SafeAreaView, RefreshControl } from 'react-native';

const TeamInfoScreen = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  // Mock data - replace with Firebase Firestore query
  const mockTeamMembers = [
    { id: '1', name: 'Aarav Kumar', role: 'Team Lead', email: 'aarav@example.com' },
    { id: '2', name: 'Priya Sharma', role: 'Developer', email: 'priya@example.com' },
    { id: '3', name: 'Rahul Singh', role: 'Designer', email: 'rahul@example.com' },
    { id: '4', name: 'Anjali Patel', role: 'QA Engineer', email: 'anjali@example.com' },
  ];

  useEffect(() => {
    loadTeamMembers();
  }, []);

  const loadTeamMembers = async () => {
    // TODO: Implement Firebase Firestore query
    // const querySnapshot = await getDocs(collection(db, 'users'));
    // const members = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    
    setTeamMembers(mockTeamMembers);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTeamMembers();
    setRefreshing(false);
  };

  const renderTeamMember = ({ item }) => (
    <View style={styles.memberCard}>
      <View style={styles.memberInfo}>
        <Text style={styles.memberName}>{item.name}</Text>
        <Text style={styles.memberRole}>{item.role}</Text>
        <Text style={styles.memberEmail}>{item.email}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Team Information</Text>
        <Text style={styles.subtitle}>Your team members and their roles</Text>
      </View>

      <FlatList
        data={teamMembers}
        renderItem={renderTeamMember}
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
  memberCard: {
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
  memberInfo: {
    gap: 4,
  },
  memberName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  memberRole: {
    fontSize: 14,
    color: '#3b82f6',
    fontWeight: '500',
  },
  memberEmail: {
    fontSize: 12,
    color: '#64748b',
  },
});

export default TeamInfoScreen; 