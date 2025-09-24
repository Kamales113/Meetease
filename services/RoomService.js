import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  getDoc,
  query, 
  where, 
  orderBy, 
  onSnapshot,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../config/firebase';

class RoomService {
  // Get all rooms
  static async getAllRooms() {
    try {
      const q = query(
        collection(db, 'rooms'),
        where('isActive', '==', true),
        orderBy('name')
      );
      
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      throw new Error(`Failed to fetch rooms: ${error.message}`);
    }
  }

  // Get room by ID
  static async getRoomById(roomId) {
    try {
      const roomDoc = await getDoc(doc(db, 'rooms', roomId));
      if (roomDoc.exists()) {
        return {
          id: roomDoc.id,
          ...roomDoc.data()
        };
      }
      throw new Error('Room not found');
    } catch (error) {
      throw new Error(`Failed to fetch room: ${error.message}`);
    }
  }

  // Create a new room (Admin only)
  static async createRoom(roomData) {
    try {
      const room = {
        ...roomData,
        createdAt: serverTimestamp(),
        isActive: true,
        status: 'available'
      };

      const docRef = await addDoc(collection(db, 'rooms'), room);
      return docRef.id;
    } catch (error) {
      throw new Error(`Failed to create room: ${error.message}`);
    }
  }

  // Update room
  static async updateRoom(roomId, updates) {
    try {
      const roomRef = doc(db, 'rooms', roomId);
      await updateDoc(roomRef, {
        ...updates,
        updatedAt: serverTimestamp()
      });
      return true;
    } catch (error) {
      throw new Error(`Failed to update room: ${error.message}`);
    }
  }

  // Delete room (soft delete)
  static async deleteRoom(roomId) {
    try {
      const roomRef = doc(db, 'rooms', roomId);
      await updateDoc(roomRef, {
        isActive: false,
        deletedAt: serverTimestamp()
      });
      return true;
    } catch (error) {
      throw new Error(`Failed to delete room: ${error.message}`);
    }
  }

  // Get available rooms for a specific time
  static async getAvailableRooms(date, startTime, endTime) {
    try {
      // First get all active rooms
      const allRooms = await this.getAllRooms();
      
      // Then check availability for each room
      const availableRooms = [];
      
      for (const room of allRooms) {
        const isAvailable = await this.checkRoomAvailability(
          room.id, 
          date, 
          startTime, 
          endTime
        );
        
        if (isAvailable) {
          availableRooms.push(room);
        }
      }
      
      return availableRooms;
    } catch (error) {
      throw new Error(`Failed to get available rooms: ${error.message}`);
    }
  }

  // Check if a room is available
  static async checkRoomAvailability(roomId, date, startTime, endTime) {
    try {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);

      const q = query(
        collection(db, 'bookings'),
        where('roomId', '==', roomId),
        where('date', '>=', startOfDay),
        where('date', '<=', endOfDay),
        where('status', '==', 'confirmed')
      );

      const querySnapshot = await getDocs(q);
      const conflictingBookings = querySnapshot.docs.filter(doc => {
        const booking = doc.data();
        const bookingStart = new Date(booking.startTime);
        const bookingEnd = new Date(booking.endTime);
        const requestedStart = new Date(startTime);
        const requestedEnd = new Date(endTime);

        return (
          (requestedStart >= bookingStart && requestedStart < bookingEnd) ||
          (requestedEnd > bookingStart && requestedEnd <= bookingEnd) ||
          (requestedStart <= bookingStart && requestedEnd >= bookingEnd)
        );
      });

      return conflictingBookings.length === 0;
    } catch (error) {
      throw new Error(`Failed to check room availability: ${error.message}`);
    }
  }

  // Get rooms by capacity
  static async getRoomsByCapacity(minCapacity, maxCapacity = null) {
    try {
      let q;
      
      if (maxCapacity) {
        q = query(
          collection(db, 'rooms'),
          where('isActive', '==', true),
          where('capacity', '>=', minCapacity),
          where('capacity', '<=', maxCapacity),
          orderBy('capacity')
        );
      } else {
        q = query(
          collection(db, 'rooms'),
          where('isActive', '==', true),
          where('capacity', '>=', minCapacity),
          orderBy('capacity')
        );
      }

      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      throw new Error(`Failed to fetch rooms by capacity: ${error.message}`);
    }
  }

  // Get rooms by features
  static async getRoomsByFeatures(features) {
    try {
      const allRooms = await this.getAllRooms();
      
      return allRooms.filter(room => {
        if (!room.features) return false;
        return features.every(feature => room.features.includes(feature));
      });
    } catch (error) {
      throw new Error(`Failed to fetch rooms by features: ${error.message}`);
    }
  }

  // Update room status
  static async updateRoomStatus(roomId, status) {
    try {
      const roomRef = doc(db, 'rooms', roomId);
      await updateDoc(roomRef, {
        status: status,
        statusUpdatedAt: serverTimestamp()
      });
      return true;
    } catch (error) {
      throw new Error(`Failed to update room status: ${error.message}`);
    }
  }

  // Real-time listener for rooms
  static subscribeToRooms(callback) {
    const q = query(
      collection(db, 'rooms'),
      where('isActive', '==', true),
      orderBy('name')
    );

    return onSnapshot(q, (snapshot) => {
      const rooms = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      callback(rooms);
    });
  }

  // Get room statistics
  static async getRoomStats() {
    try {
      const allRooms = await this.getAllRooms();
      
      const stats = {
        totalRooms: allRooms.length,
        availableRooms: allRooms.filter(room => room.status === 'available').length,
        occupiedRooms: allRooms.filter(room => room.status === 'occupied').length,
        maintenanceRooms: allRooms.filter(room => room.status === 'maintenance').length,
        averageCapacity: allRooms.length > 0 ? 
          allRooms.reduce((sum, room) => sum + room.capacity, 0) / allRooms.length : 0,
        totalCapacity: allRooms.reduce((sum, room) => sum + room.capacity, 0)
      };

      return stats;
    } catch (error) {
      throw new Error(`Failed to get room stats: ${error.message}`);
    }
  }

  // Get room utilization
  static async getRoomUtilization(roomId, dateRange) {
    try {
      const { startDate, endDate } = dateRange;
      
      const q = query(
        collection(db, 'bookings'),
        where('roomId', '==', roomId),
        where('date', '>=', startDate),
        where('date', '<=', endDate),
        where('status', '==', 'confirmed')
      );

      const querySnapshot = await getDocs(q);
      const bookings = querySnapshot.docs.map(doc => doc.data());

      const totalHours = bookings.reduce((sum, booking) => {
        const start = new Date(booking.startTime);
        const end = new Date(booking.endTime);
        return sum + (end - start) / (1000 * 60 * 60);
      }, 0);

      const totalDays = (endDate - startDate) / (1000 * 60 * 60 * 24);
      const totalAvailableHours = totalDays * 24; // Assuming 24-hour availability

      return {
        totalBookings: bookings.length,
        totalHours: totalHours,
        utilizationRate: totalAvailableHours > 0 ? (totalHours / totalAvailableHours) * 100 : 0,
        averageBookingDuration: bookings.length > 0 ? totalHours / bookings.length : 0
      };
    } catch (error) {
      throw new Error(`Failed to get room utilization: ${error.message}`);
    }
  }
}

export default RoomService; 