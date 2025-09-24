import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';

export default function WelcomeScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        {/* Large Icon */}
        <View style={styles.iconContainer}>
          <View style={styles.iconGradient}>
            <Text style={styles.iconEmoji}>📅</Text>
          </View>
        </View>
        {/* Title */}
        <Text style={styles.title}>Welcome to MeetEase</Text>
        {/* Subtitle */}
        <Text style={styles.subtitle}>Transform the way your team books meeting rooms</Text>

        {/* Feature Cards */}
        <View style={styles.card}>
          <View style={styles.cardIconGradient}><Text style={styles.cardIcon}>📅</Text></View>
          <View style={styles.cardTextContainer}>
            <Text style={styles.cardTitle}>Smart Booking</Text>
            <Text style={styles.cardDesc}>AI-powered room suggestions based on your preferences</Text>
          </View>
        </View>
        <View style={styles.card}>
          <View style={[styles.cardIconGradient, {backgroundColor: '#06b6d4'}]}><Text style={styles.cardIcon}>👥</Text></View>
          <View style={styles.cardTextContainer}>
            <Text style={styles.cardTitle}>Team Management</Text>
            <Text style={styles.cardDesc}>Coordinate meetings with your team members effortlessly</Text>
          </View>
        </View>
        <View style={styles.card}>
          <View style={styles.cardIconGradient}><Text style={styles.cardIcon}>⏰</Text></View>
          <View style={styles.cardTextContainer}>
            <Text style={styles.cardTitle}>Real-time Updates</Text>
            <Text style={styles.cardDesc}>Instant notifications and schedule synchronization</Text>
          </View>
        </View>

        {/* Why Choose Section */}
        <View style={styles.whyCard}>
          <Text style={styles.whyTitle}>Why choose MeetEase?</Text>
          <View style={styles.whyRow}><Text style={styles.whyIcon}>⭐</Text><Text style={styles.whyText}>Increase productivity by 40%</Text></View>
          <View style={styles.whyRow}><Text style={styles.whyIcon}>🛡️</Text><Text style={styles.whyText}>Enterprise-grade security</Text></View>
          <View style={styles.whyRow}><Text style={styles.whyIcon}>👥</Text><Text style={styles.whyText}>Trusted by 10,000+ companies</Text></View>
        </View>

        {/* Get Started Button */}
        <TouchableOpacity style={styles.getStartedBtn} onPress={() => navigation.navigate('CompanyName')}>
          <Text style={styles.getStartedText}>Get Started  →</Text>
        </TouchableOpacity>
        {/* Sign In Button */}
        <TouchableOpacity style={styles.signInBtn} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.signInText}>Already have an account? Sign In</Text>
        </TouchableOpacity>
        {/* Footer */}
        <Text style={styles.footerText}>By continuing, you agree to our Terms of Service and Privacy Policy</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 24,
  },
  container: {
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  iconContainer: {
    marginTop: 16,
    marginBottom: 24,
  },
  iconGradient: {
    width: 72,
    height: 72,
    borderRadius: 24,
    backgroundColor: 'linear-gradient(90deg, #7c3aed 0%, #38bdf8 100%)',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#7c3aed', // fallback for RN
    shadowColor: '#7c3aed',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  iconEmoji: {
    fontSize: 36,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#18181b',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 24,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    width: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardIconGradient: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#7c3aed',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  cardIcon: {
    fontSize: 22,
    color: '#fff',
  },
  cardTextContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#18181b',
    marginBottom: 2,
  },
  cardDesc: {
    fontSize: 13,
    color: '#64748b',
  },
  whyCard: {
    backgroundColor: '#f1f5f9',
    borderRadius: 16,
    padding: 18,
    marginBottom: 24,
    width: '100%',
    alignItems: 'flex-start',
  },
  whyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#18181b',
    marginBottom: 10,
  },
  whyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  whyIcon: {
    fontSize: 18,
    marginRight: 8,
    color: '#7c3aed',
  },
  whyText: {
    fontSize: 14,
    color: '#64748b',
  },
  getStartedBtn: {
    width: '100%',
    backgroundColor: '#7c3aed',
    borderRadius: 30,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 14,
    shadowColor: '#7c3aed',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  getStartedText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  signInBtn: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#c7d2fe',
    borderRadius: 30,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 18,
  },
  signInText: {
    color: '#7c3aed',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footerText: {
    fontSize: 12,
    color: '#a1a1aa',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 8,
  },
}); 