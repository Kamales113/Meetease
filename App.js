import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';

// Import screens with fallbacks
import SplashScreen from './screens/Common/SplashScreen';
import WelcomeScreen from './screens/Common/WelcomeScreen';
import RoleSelectionScreen from './screens/Auth/RoleSelectionScreen';
import IdentityConfirmationScreen from './screens/Auth/IdentityConfirmationScreen';
import LoginScreen from './screens/Auth/LoginScreen';
import SignUpScreen from './screens/Auth/SignUpScreen';
import CompanyNameScreen from './screens/Auth/CompanyNameScreen';

// Employee screens
import EmployeeHomeScreen from './screens/Employee/HomeScreen';
import TeamInfoScreen from './screens/Employee/TeamInfoScreen';
import EmployeeProfileScreen from './screens/Employee/ProfileScreen';

// Team Lead screens
import AvailableRoomsScreen from './screens/TeamLead/AvailableRoomsScreen';
import BookRoomScreen from './screens/TeamLead/BookRoomScreen';
import MyBookingsScreen from './screens/TeamLead/MyBookingsScreen';
import TeamLeadProfileScreen from './screens/TeamLead/ProfileScreen';

// Admin screens
import DashboardScreen from './screens/Admin/DashboardScreen';
import RoomManagementScreen from './screens/Admin/RoomManagementScreen';
import UserManagementScreen from './screens/Admin/UserManagementScreen';
import SettingsScreen from './screens/Admin/SettingsScreen';

// Common screens
import NotFoundScreen from './screens/Common/NotFoundScreen';

// Fallback components for missing AuthContext
const FallbackAuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = React.useState(null);
  const [userRole, setUserRole] = React.useState('employee');
  const [loading, setLoading] = React.useState(false);
  const [userProfile, setUserProfile] = React.useState(null);

  const signIn = async (email, password) => {
    // Mock sign in for now
    setCurrentUser({ uid: 'mock-user-id', email });
    setUserRole('employee');
    setUserProfile({ firstName: 'User', displayName: 'User' });
  };

  const resetPassword = async (email) => {
    // Mock password reset
    console.log('Password reset requested for:', email);
  };

  const logout = async () => {
    setCurrentUser(null);
    setUserRole(null);
    setUserProfile(null);
  };

  const value = {
    currentUser,
    userRole,
    userProfile,
    signIn,
    resetPassword,
    logout,
    loading
  };

  return (
    <View style={{ flex: 1 }}>
      {children}
    </View>
  );
};

// Try to import AuthContext, fallback if not available
let AuthProvider, useAuth;
try {
  const authContext = require('./contexts/AuthContext');
  AuthProvider = authContext.AuthProvider;
  useAuth = authContext.useAuth;
} catch (error) {
  console.warn('AuthContext not found, using fallback');
  AuthProvider = FallbackAuthProvider;
  useAuth = () => ({
    currentUser: null,
    userRole: 'employee',
    userProfile: null,
    signIn: async () => {},
    resetPassword: async () => {},
    logout: async () => {},
    loading: false
  });
}

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Employee Tab Navigator
function EmployeeTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#3b82f6',
        tabBarInactiveTintColor: '#64748b',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#e2e8f0',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        headerShown: false,
      }}
    >
      <Tab.Screen 
        name="EmployeeHome" 
        component={EmployeeHomeScreen}
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ color, fontSize: size }}>🏠</Text>
          ),
        }}
      />
      <Tab.Screen 
        name="TeamInfo" 
        component={TeamInfoScreen}
        options={{
          title: 'Team',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ color, fontSize: size }}>👥</Text>
          ),
        }}
      />
      <Tab.Screen 
        name="EmployeeProfile" 
        component={EmployeeProfileScreen}
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ color, fontSize: size }}>👤</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

// Team Lead Tab Navigator
function TeamLeadTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#3b82f6',
        tabBarInactiveTintColor: '#64748b',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#e2e8f0',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        headerShown: false,
      }}
    >
      <Tab.Screen 
        name="AvailableRooms" 
        component={AvailableRoomsScreen}
        options={{
          title: 'Rooms',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ color, fontSize: size }}>🏢</Text>
          ),
        }}
      />
      <Tab.Screen 
        name="BookRoom" 
        component={BookRoomScreen}
        options={{
          title: 'Book',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ color, fontSize: size }}>📅</Text>
          ),
        }}
      />
      <Tab.Screen 
        name="MyBookings" 
        component={MyBookingsScreen}
        options={{
          title: 'My Bookings',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ color, fontSize: size }}>📋</Text>
          ),
        }}
      />
      <Tab.Screen 
        name="TeamLeadProfile" 
        component={TeamLeadProfileScreen}
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ color, fontSize: size }}>👤</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

// Admin Stack Navigator (no tabs, sidebar navigation)
function AdminStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#3b82f6',
        },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="AdminDashboard" 
        component={DashboardScreen}
        options={{ title: 'Admin Dashboard' }}
      />
      <Stack.Screen 
        name="RoomManagement" 
        component={RoomManagementScreen}
        options={{ title: 'Room Management' }}
      />
      <Stack.Screen 
        name="UserManagement" 
        component={UserManagementScreen}
        options={{ title: 'User Management' }}
      />
      <Stack.Screen 
        name="Settings" 
        component={SettingsScreen}
        options={{ title: 'Settings' }}
      />
    </Stack.Navigator>
  );
}

// Main App Navigator with Authentication
function AppNavigator() {
  const { currentUser, userRole, loading } = useAuth();

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="CompanyName" component={CompanyNameScreen} />
        <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
        <Stack.Screen name="IdentityConfirmation" component={IdentityConfirmationScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        {currentUser ? (
          <>
            {userRole === 'employee' && (
              <Stack.Screen name="Employee" component={EmployeeTabNavigator} />
            )}
            {userRole === 'teamlead' && (
              <Stack.Screen name="TeamLead" component={TeamLeadTabNavigator} />
            )}
            {userRole === 'admin' && (
              <Stack.Screen name="Admin" component={AdminStackNavigator} />
            )}
          </>
        ) : null}
        <Stack.Screen name="NotFound" component={NotFoundScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Main App Component with Auth Provider
export default function App() {
  return (
    <AuthProvider>
      <AppNavigator />
      <StatusBar style="auto" />
    </AuthProvider>
  );
}
