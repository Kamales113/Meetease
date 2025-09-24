# MeetEase - Smart Meeting Room Booking System

MeetEase is an enterprise-grade meeting room booking application built with React Native and Firebase, designed to streamline workspace collaboration through intelligent room management and real-time notifications.

## 🚀 Features

### Role-Based Access Control
- **Employee**: View room availability, team bookings, and profile management
- **Team Lead**: Book rooms, manage team bookings, and receive notifications
- **Admin**: Full system management, user administration, and analytics

### Core Functionality
- **Real-time Room Status**: Color-coded availability indicators (Green: Available, Red: Occupied, Yellow: Maintenance)
- **Smart Booking System**: Step-by-step booking process with automatic availability checking
- **Team Notifications**: Automatic FCM notifications to team members upon booking
- **Secure Authentication**: Email/password + OTP verification with Firebase Auth
- **Live Updates**: Real-time data synchronization across all users

### Technical Features
- **Firebase Integration**: Firestore for real-time data, Auth for secure login
- **Push Notifications**: Firebase Cloud Messaging for instant team updates
- **Role-based Permissions**: Secure access control with hierarchical permissions
- **Offline Support**: Graceful handling of network connectivity issues
- **Cross-platform**: Works on iOS and Android with Expo

## 📱 User Roles & Capabilities

### 👤 Employee
- View real-time room availability and occupancy status
- See which team booked each room and for how long
- Access team information and personal profile
- Receive notifications about team bookings

### 👥 Team Lead
- **Book Rooms**: Step-by-step booking process
  - Select date and time
  - Choose from available rooms with capacity and layout info
  - Enter team name and member emails
- **Manage Bookings**: View, edit, and cancel team bookings
- **Notifications**: Automatically notify team members via FCM
- **Room Information**: View seating capacity and layout details

### 🔧 Administrator
- **User Management**: Add, edit, and manage user roles
- **Room Management**: Add, edit, and delete meeting rooms
- **Booking Oversight**: View and manage all system bookings
- **System Analytics**: Monitor room utilization and booking statistics
- **Security Management**: Reset passwords and manage user access

## 🏗️ Architecture

### Frontend (React Native + Expo)
```
meetease-app/
├── App.js                 # Main app with navigation
├── contexts/
│   └── AuthContext.js     # Authentication state management
├── services/
│   ├── BookingService.js  # Booking operations
│   └── RoomService.js     # Room management
├── screens/
│   ├── Auth/             # Authentication screens
│   ├── Employee/         # Employee-specific screens
│   ├── TeamLead/         # Team Lead screens
│   ├── Admin/           # Admin dashboard screens
│   └── Common/          # Shared screens
└── config/
    └── firebase.js       # Firebase configuration
```

### Backend (Firebase)
- **Firestore Collections**:
  - `users/`: User profiles and roles
  - `rooms/`: Room information and status
  - `bookings/`: Booking records and history

- **Firebase Services**:
  - **Authentication**: Email/password + OTP
  - **Firestore**: Real-time database
  - **Cloud Messaging**: Push notifications
  - **Storage**: File attachments (future)

## 🔐 Security Features

### Authentication
- **Multi-factor Authentication**: Email/password + OTP verification
- **Role-based Access**: Hierarchical permissions (Employee < Team Lead < Admin)
- **Secure Token Management**: Automatic token refresh and validation
- **Password Reset**: Secure email-based password recovery

### Data Security
- **Encrypted Communication**: All data encrypted in transit
- **Role-based Data Access**: Users only see data relevant to their role
- **Audit Trail**: Complete booking history and user actions
- **Input Validation**: Comprehensive client and server-side validation

## 📊 Real-time Features

### Live Updates
- **Room Status**: Real-time availability updates
- **Booking Changes**: Instant notification of booking modifications
- **Team Notifications**: Automatic FCM notifications for team events
- **Cross-device Sync**: Changes reflect immediately across all devices

### Notifications
- **Booking Confirmations**: Team members notified of new bookings
- **Booking Updates**: Notifications for booking changes or cancellations
- **Room Status**: Alerts for room availability changes
- **System Announcements**: Admin broadcast messages

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- Expo CLI
- Firebase project setup
- iOS Simulator or Android Emulator

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd meetease-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Firebase Setup**
   - Create a Firebase project
   - Enable Authentication, Firestore, and Cloud Messaging
   - Update `config/firebase.js` with your Firebase config
   - Set up Firestore security rules

4. **Environment Configuration**
   - Add your Firebase configuration
   - Configure FCM for push notifications
   - Set up VAPID keys for web notifications

5. **Start the development server**
   ```bash
   npm start
   # or
   expo start
   ```

### Firebase Configuration

1. **Create Firestore Collections**:
   ```javascript
   // users collection
   {
     uid: "user_id",
     email: "user@company.com",
     role: "employee|teamlead|admin",
     firstName: "John",
     lastName: "Doe",
     displayName: "John Doe",
     fcmToken: "fcm_token",
     isActive: true,
     createdAt: timestamp
   }

   // rooms collection
   {
     id: "room_id",
     name: "Conference Room A",
     capacity: 8,
     seatingLayout: "U-shaped",
     features: ["projector", "whiteboard"],
     status: "available|occupied|maintenance",
     isActive: true
   }

   // bookings collection
   {
     id: "booking_id",
     roomId: "room_id",
     roomName: "Conference Room A",
     date: timestamp,
     startTime: timestamp,
     endTime: timestamp,
     teamName: "Development Team",
     teamMembers: ["user1@email.com", "user2@email.com"],
     bookedBy: "user_id",
     status: "confirmed|cancelled",
     createdAt: timestamp
   }
   ```

2. **Firestore Security Rules**:
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       // Users can read their own profile
       match /users/{userId} {
         allow read, write: if request.auth != null && request.auth.uid == userId;
         allow read: if request.auth != null && 
           (resource.data.role == 'admin' || request.auth.uid == userId);
       }
       
       // Room access based on role
       match /rooms/{roomId} {
         allow read: if request.auth != null;
         allow write: if request.auth != null && 
           get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
       }
       
       // Booking access based on role and ownership
       match /bookings/{bookingId} {
         allow read: if request.auth != null && 
           (resource.data.bookedBy == request.auth.uid || 
            get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
         allow create: if request.auth != null;
         allow update, delete: if request.auth != null && 
           (resource.data.bookedBy == request.auth.uid || 
            get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
       }
     }
   }
   ```

## 📱 Usage Guide

### For Employees
1. **Login** with your company email and password
2. **View Rooms** to see real-time availability
3. **Check Team Bookings** to stay informed about team meetings
4. **Update Profile** with your information

### For Team Leads
1. **Book a Room** using the step-by-step process:
   - Select date and time
   - Choose from available rooms
   - Enter team information
2. **Manage Bookings** in the "My Bookings" tab
3. **Cancel/Edit** bookings as needed
4. **Team members** receive automatic notifications

### For Administrators
1. **Dashboard** provides system overview and statistics
2. **User Management** to add/edit users and roles
3. **Room Management** to configure meeting spaces
4. **Settings** for system configuration

## 🔧 Development

### Project Structure
```
src/
├── components/          # Reusable UI components
├── contexts/           # React contexts (Auth, etc.)
├── services/           # API and business logic
├── screens/            # Screen components by role
├── config/             # Configuration files
├── utils/              # Utility functions
└── assets/             # Images, fonts, etc.
```

### Key Technologies
- **React Native**: Cross-platform mobile development
- **Expo**: Development platform and tools
- **Firebase**: Backend services and real-time database
- **React Navigation**: Navigation and routing
- **AsyncStorage**: Local data persistence

### Code Style
- **ESLint**: Code linting and formatting
- **Prettier**: Code formatting
- **TypeScript**: Type safety (future enhancement)
- **Component-based**: Modular and reusable components

## 🚀 Deployment

### Expo Build
```bash
# Build for iOS
expo build:ios

# Build for Android
expo build:android

# Build for web
expo build:web
```

### Firebase Deployment
1. Configure Firebase hosting
2. Deploy security rules
3. Set up production environment variables
4. Configure FCM for production

## 📈 Future Enhancements

### Planned Features
- **Calendar Integration**: Sync with Google Calendar, Outlook
- **Room Analytics**: Advanced utilization reporting
- **Mobile Check-in**: QR code room check-in
- **Video Conferencing**: Built-in video call integration
- **Resource Management**: Equipment and catering booking
- **Multi-location Support**: Multiple office locations
- **API Integration**: Third-party system integrations

### Technical Improvements
- **TypeScript Migration**: Full type safety
- **Performance Optimization**: Lazy loading and caching
- **Offline Mode**: Enhanced offline functionality
- **Testing**: Comprehensive unit and integration tests
- **CI/CD**: Automated testing and deployment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- **Documentation**: Check the wiki for detailed guides
- **Issues**: Report bugs and feature requests on GitHub
- **Email**: support@meetease.com
- **Slack**: Join our community channel

---

**MeetEase** - Making meeting room booking simple, secure, and efficient. 