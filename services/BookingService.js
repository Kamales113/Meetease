import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  onSnapshot,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';
import { db } from '../config/firebase';

class BookingService {
  // Create a new booking
  static async createBooking(bookingData) {
    try {
      const booking = {
        ...bookingData,
        createdAt: serverTimestamp(),
        status: 'confirmed',
        isActive: true
      };

      const docRef = await addDoc(collection(db, 'bookings'), booking);
      
      // Send FCM notification to team members
      await this.sendBookingNotification(bookingData.teamMembers, {
        title: 'New Room Booking',
        body: `${bookingData.roomName} has been booked for ${bookingData.startTime} - ${bookingData.endTime}`,
        data: {
          type: 'booking_created',
          bookingId: docRef.id,
          roomName: bookingData.roomName
        }
      });

      return docRef.id;
    } catch (error) {
      throw new Error(`Failed to create booking: ${error.message}`);
    }
  }

  // Get all bookings for a user
  static async getUserBookings(userId, role) {
    try {
      let q;
      
      if (role === 'admin') {
        // Admin can see all bookings
        q = query(
          collection(db, 'bookings'),
          orderBy('startTime', 'desc')
        );
      } else if (role === 'teamlead') {
        // Team leads can see their own bookings and team bookings
        q = query(
          collection(db, 'bookings'),
          where('bookedBy', '==', userId),
          orderBy('startTime', 'desc')
        );
      } else {
        // Employees can see team bookings
        q = query(
          collection(db, 'bookings'),
          where('teamMembers', 'array-contains', userId),
          orderBy('startTime', 'desc')
        );
      }

      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      throw new Error(`Failed to fetch bookings: ${error.message}`);
    }
  }

  // Get bookings for a specific room
  static async getRoomBookings(roomId, date) {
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
        where('status', '==', 'confirmed'),
        orderBy('startTime')
      );

      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      throw new Error(`Failed to fetch room bookings: ${error.message}`);
    }
  }

  // Cancel a booking
  static async cancelBooking(bookingId, userId, role) {
    try {
      const bookingRef = doc(db, 'bookings', bookingId);
      
      // Check if user has permission to cancel
      const bookingDoc = await getDocs(query(
        collection(db, 'bookings'),
        where('__name__', '==', bookingId)
      ));
      
      if (!bookingDoc.empty) {
        const booking = bookingDoc.docs[0].data();
        
        if (role !== 'admin' && booking.bookedBy !== userId) {
          throw new Error('You do not have permission to cancel this booking');
        }

        await updateDoc(bookingRef, {
          status: 'cancelled',
          cancelledAt: serverTimestamp(),
          cancelledBy: userId
        });

        // Send cancellation notification
        await this.sendBookingNotification(booking.teamMembers, {
          title: 'Booking Cancelled',
          body: `Booking for ${booking.roomName} has been cancelled`,
          data: {
            type: 'booking_cancelled',
            bookingId: bookingId,
            roomName: booking.roomName
          }
        });

        return true;
      }
    } catch (error) {
      throw new Error(`Failed to cancel booking: ${error.message}`);
    }
  }

  // Update booking
  static async updateBooking(bookingId, updates, userId, role) {
    try {
      const bookingRef = doc(db, 'bookings', bookingId);
      
      // Check permissions
      const bookingDoc = await getDocs(query(
        collection(db, 'bookings'),
        where('__name__', '==', bookingId)
      ));
      
      if (!bookingDoc.empty) {
        const booking = bookingDoc.docs[0].data();
        
        if (role !== 'admin' && booking.bookedBy !== userId) {
          throw new Error('You do not have permission to update this booking');
        }

        await updateDoc(bookingRef, {
          ...updates,
          updatedAt: serverTimestamp(),
          updatedBy: userId
        });

        // Send update notification
        await this.sendBookingNotification(booking.teamMembers, {
          title: 'Booking Updated',
          body: `Booking for ${booking.roomName} has been updated`,
          data: {
            type: 'booking_updated',
            bookingId: bookingId,
            roomName: booking.roomName
          }
        });

        return true;
      }
    } catch (error) {
      throw new Error(`Failed to update booking: ${error.message}`);
    }
  }

  // Check room availability
  static async checkRoomAvailability(roomId, date, startTime, endTime, excludeBookingId = null) {
    try {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);

      let q = query(
        collection(db, 'bookings'),
        where('roomId', '==', roomId),
        where('date', '>=', startOfDay),
        where('date', '<=', endOfDay),
        where('status', '==', 'confirmed')
      );

      if (excludeBookingId) {
        q = query(q, where('__name__', '!=', excludeBookingId));
      }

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
      throw new Error(`Failed to check availability: ${error.message}`);
    }
  }

  // Real-time listener for bookings
  static subscribeToBookings(userId, role, callback) {
    let q;
    
    if (role === 'admin') {
      q = query(
        collection(db, 'bookings'),
        orderBy('startTime', 'desc')
      );
    } else if (role === 'teamlead') {
      q = query(
        collection(db, 'bookings'),
        where('bookedBy', '==', userId),
        orderBy('startTime', 'desc')
      );
    } else {
      q = query(
        collection(db, 'bookings'),
        where('teamMembers', 'array-contains', userId),
        orderBy('startTime', 'desc')
      );
    }

    return onSnapshot(q, (snapshot) => {
      const bookings = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      callback(bookings);
    });
  }

  // Send FCM notification (placeholder - implement with your FCM server)
  static async sendBookingNotification(userIds, notification) {
    try {
      // This would typically call your backend API to send FCM notifications
      // For now, we'll just log the notification
      console.log('Sending notification:', notification, 'to users:', userIds);
      
      // You would implement this with your backend:
      // await fetch('/api/send-notification', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ userIds, notification })
      // });
    } catch (error) {
      console.error('Failed to send notification:', error);
    }
  }

  // Get booking statistics
  static async getBookingStats(userId, role, dateRange) {
    try {
      const { startDate, endDate } = dateRange;
      
      let q = query(
        collection(db, 'bookings'),
        where('date', '>=', startDate),
        where('date', '<=', endDate),
        where('status', '==', 'confirmed')
      );

      if (role !== 'admin') {
        q = query(q, where('bookedBy', '==', userId));
      }

      const querySnapshot = await getDocs(q);
      const bookings = querySnapshot.docs.map(doc => doc.data());

      return {
        totalBookings: bookings.length,
        totalHours: bookings.reduce((sum, booking) => {
          const start = new Date(booking.startTime);
          const end = new Date(booking.endTime);
          return sum + (end - start) / (1000 * 60 * 60);
        }, 0),
        averageDuration: bookings.length > 0 ? 
          bookings.reduce((sum, booking) => {
            const start = new Date(booking.startTime);
            const end = new Date(booking.endTime);
            return sum + (end - start) / (1000 * 60 * 60);
          }, 0) / bookings.length : 0
      };
    } catch (error) {
      throw new Error(`Failed to get booking stats: ${error.message}`);
    }
  }
}

export default BookingService; 