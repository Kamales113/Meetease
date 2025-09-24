import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, SafeAreaView, RefreshControl, Alert, TextInput, Modal } from 'react-native';

const UserManagementScreen = ({ navigation }) => {
  const [users, setUsers] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    employeeId: '',
    role: 'employee',
  });

  // Mock data - replace with Firebase Firestore query
  const mockUsers = [
    {
      id: 'user1',
      name: 'Aarav Kumar',
      email: 'aarav@example.com',
      employeeId: 'EMP001',
      role: 'teamlead',
      createdAt: '2022-06-15',
    },
    {
      id: 'user2',
      name: 'Priya Sharma',
      email: 'priya@example.com',
      employeeId: 'EMP002',
      role: 'employee',
      createdAt: '2023-01-10',
    },
    {
      id: 'user3',
      name: 'Rahul Singh',
      email: 'rahul@example.com',
      employeeId: 'EMP003',
      role: 'employee',
      createdAt: '2023-03-20',
    },
    {
      id: 'user4',
      name: 'Anjali Patel',
      email: 'anjali@example.com',
      employeeId: 'EMP004',
      role: 'admin',
      createdAt: '2022-12-01',
    },
  ];

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    // TODO: Implement Firebase Firestore query for users
    // const querySnapshot = await getDocs(collection(db, 'users'));
    // const usersData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    
    setUsers(mockUsers);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadUsers();
    setRefreshing(false);
  };

  const handleAddUser = () => {
    setEditingUser(null);
    setFormData({ name: '', email: '', employeeId: '', role: 'employee' });
    setModalVisible(true);
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      employeeId: user.employeeId,
      role: user.role,
    });
    setModalVisible(true);
  };

  const handleDeleteUser = (user) => {
    Alert.alert(
      'Delete User',
      `Are you sure you want to delete ${user.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              // TODO: Implement Firebase Firestore user deletion
              // await deleteDoc(doc(db, 'users', user.id));

              // Simulate API call
              setTimeout(() => {
                const updatedUsers = users.filter(u => u.id !== user.id);
                setUsers(updatedUsers);
                Alert.alert('Success', 'User deleted successfully');
              }, 1000);

            } catch (error) {
              Alert.alert('Error', 'Failed to delete user. Please try again.');
            }
          },
        },
      ]
    );
  };

  const handleSaveUser = async () => {
    if (!formData.name.trim() || !formData.email.trim() || !formData.employeeId.trim()) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    try {
      if (editingUser) {
        // TODO: Implement Firebase Firestore user update
        // await updateDoc(doc(db, 'users', editingUser.id), {
        //   name: formData.name.trim(),
        //   email: formData.email.trim(),
        //   employeeId: formData.employeeId.trim(),
        //   role: formData.role,
        // });

        // Simulate API call
        setTimeout(() => {
          const updatedUsers = users.map(user =>
            user.id === editingUser.id
              ? { ...user, name: formData.name.trim(), email: formData.email.trim(), employeeId: formData.employeeId.trim(), role: formData.role }
              : user
          );
          setUsers(updatedUsers);
          setModalVisible(false);
          Alert.alert('Success', 'User updated successfully');
        }, 1000);

      } else {
        // TODO: Implement Firebase Firestore user creation
        // const newUser = {
        //   name: formData.name.trim(),
        //   email: formData.email.trim(),
        //   employeeId: formData.employeeId.trim(),
        //   role: formData.role,
        //   createdAt: serverTimestamp(),
        // };
        // await addDoc(collection(db, 'users'), newUser);

        // Simulate API call
        setTimeout(() => {
          const newUser = {
            id: `user${Date.now()}`,
            name: formData.name.trim(),
            email: formData.email.trim(),
            employeeId: formData.employeeId.trim(),
            role: formData.role,
            createdAt: new Date().toISOString().split('T')[0],
          };
          setUsers([...users, newUser]);
          setModalVisible(false);
          Alert.alert('Success', 'User added successfully');
        }, 1000);
      }

    } catch (error) {
      Alert.alert('Error', 'Failed to save user. Please try again.');
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return '#ef4444';
      case 'teamlead': return '#f59e0b';
      case 'employee': return '#3b82f6';
      default: return '#64748b';
    }
  };

  const getRoleDisplayName = (role) => {
    switch (role) {
      case 'admin': return 'Admin';
      case 'teamlead': return 'Team Lead';
      case 'employee': return 'Employee';
      default: return 'Unknown';
    }
  };

  const renderUser = ({ item }) => (
    <View style={styles.userCard}>
      <View style={styles.userHeader}>
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{item.name}</Text>
          <Text style={styles.userEmail}>{item.email}</Text>
        </View>
        <View style={[styles.roleBadge, { backgroundColor: getRoleColor(item.role) }]}>
          <Text style={styles.roleText}>{getRoleDisplayName(item.role)}</Text>
        </View>
      </View>

      <View style={styles.userDetails}>
        <Text style={styles.userEmployeeId}>ID: {item.employeeId}</Text>
        <Text style={styles.userCreatedAt}>Joined: {item.createdAt}</Text>
      </View>

      <View style={styles.userActions}>
        <TouchableOpacity 
          style={styles.editButton}
          onPress={() => handleEditUser(item)}
        >
          <Text style={styles.editButtonText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.deleteButton}
          onPress={() => handleDeleteUser(item)}
        >
          <Text style={styles.deleteButtonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>User Management</Text>
        <Text style={styles.subtitle}>Manage users and their roles</Text>
      </View>

      <FlatList
        data={users}
        renderItem={renderUser}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      />

      <TouchableOpacity style={styles.addButton} onPress={handleAddUser}>
        <Text style={styles.addButtonText}>+ Add New User</Text>
      </TouchableOpacity>

      {/* Add/Edit User Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {editingUser ? 'Edit User' : 'Add New User'}
            </Text>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Full Name *</Text>
              <TextInput
                style={styles.input}
                value={formData.name}
                onChangeText={(text) => setFormData({ ...formData, name: text })}
                placeholder="Enter full name"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email *</Text>
              <TextInput
                style={styles.input}
                value={formData.email}
                onChangeText={(text) => setFormData({ ...formData, email: text })}
                placeholder="Enter email address"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Employee ID *</Text>
              <TextInput
                style={styles.input}
                value={formData.employeeId}
                onChangeText={(text) => setFormData({ ...formData, employeeId: text })}
                placeholder="Enter employee ID"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Role *</Text>
              <View style={styles.roleSelector}>
                {['employee', 'teamlead', 'admin'].map((role) => (
                  <TouchableOpacity
                    key={role}
                    style={[
                      styles.roleOption,
                      formData.role === role && styles.roleOptionSelected
                    ]}
                    onPress={() => setFormData({ ...formData, role })}
                  >
                    <Text style={[
                      styles.roleOptionText,
                      formData.role === role && styles.roleOptionTextSelected
                    ]}>
                      {getRoleDisplayName(role)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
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
                onPress={handleSaveUser}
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
  userCard: {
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
  userHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 2,
  },
  userEmail: {
    fontSize: 14,
    color: '#64748b',
  },
  roleBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  roleText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '500',
  },
  userDetails: {
    gap: 4,
    marginBottom: 12,
  },
  userEmployeeId: {
    fontSize: 14,
    color: '#64748b',
  },
  userCreatedAt: {
    fontSize: 12,
    color: '#94a3b8',
  },
  userActions: {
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
  roleSelector: {
    flexDirection: 'row',
    gap: 8,
  },
  roleOption: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#d1d5db',
    alignItems: 'center',
  },
  roleOptionSelected: {
    backgroundColor: '#3b82f6',
    borderColor: '#3b82f6',
  },
  roleOptionText: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },
  roleOptionTextSelected: {
    color: '#ffffff',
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

export default UserManagementScreen; 