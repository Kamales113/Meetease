import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView } from 'react-native';

const RoleSelectionScreen = ({ navigation }) => {
  const handleSelectRole = (role) => {
    // Navigate to Identity Confirmation with the selected role
    navigation.navigate('IdentityConfirmation', { role });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Choose Your Role</Text>
        <Text style={styles.subtitle}>Select your role to continue</Text>
        
        <View style={styles.roleContainer}>
          <TouchableOpacity 
            style={styles.roleButton}
            onPress={() => handleSelectRole('employee')}
          >
            <Text style={styles.roleTitle}>Employee</Text>
            <Text style={styles.roleDescription}>View room status and team info</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.roleButton}
            onPress={() => handleSelectRole('teamlead')}
          >
            <Text style={styles.roleTitle}>Team Lead</Text>
            <Text style={styles.roleDescription}>Book rooms and manage team meetings</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.roleButton}
            onPress={() => handleSelectRole('admin')}
          >
            <Text style={styles.roleTitle}>Admin</Text>
            <Text style={styles.roleDescription}>Manage users, rooms, and system settings</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
    maxWidth: 300,
  },
  roleContainer: {
    gap: 16,
    width: '100%',
    maxWidth: 320,
  },
  roleButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#3b82f6',
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  roleTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#3b82f6',
    marginBottom: 4,
  },
  roleDescription: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
  },
});

export default RoleSelectionScreen; 