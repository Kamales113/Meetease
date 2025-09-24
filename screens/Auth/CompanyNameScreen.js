import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, Alert, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function CompanyNameScreen({ navigation }) {
  const [company, setCompany] = useState('');

  const handleContinue = () => {
    if (!company.trim()) {
      Alert.alert('Error', 'Please enter your company name');
      return;
    }
    navigation.navigate('RoleSelection', { company });
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.innerContainer}>
        {/* Icon at the top */}
        <View style={styles.iconContainer}>
          <Image source={require('../../assets/icon.png')} style={styles.icon} />
        </View>
        <Text style={styles.title}>What's your company name?</Text>
        <Text style={styles.subtitle}>Help us personalize your experience</Text>
        <View style={styles.card}>
          <Text style={styles.inputLabel}>Company Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your company name"
            value={company}
            onChangeText={setCompany}
            placeholderTextColor="#94a3b8"
          />
        </View>
        <LinearGradient
          colors={["#c3aed6", "#6dd5ed"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradientButton}
        >
          <TouchableOpacity style={styles.button} onPress={handleContinue} activeOpacity={0.8}>
            <Text style={styles.buttonText}>Continue  →</Text>
          </TouchableOpacity>
        </LinearGradient>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backButtonText}>←  Back</Text>
        </TouchableOpacity>
        {/* Step Indicator */}
        <View style={styles.stepIndicatorContainer}>
          <View style={[styles.dot, styles.activeDot]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
        <Text style={styles.stepText}>Step 1 of 4</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerContainer: {
    width: '100%',
    maxWidth: 420,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    paddingHorizontal: 16,
  },
  iconContainer: {
    marginBottom: 24,
    marginTop: 12,
    alignItems: 'center',
  },
  icon: {
    width: 56,
    height: 56,
    borderRadius: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 28,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
    alignItems: 'flex-start',
  },
  inputLabel: {
    fontSize: 15,
    color: '#334155',
    marginBottom: 8,
    fontWeight: '600',
  },
  input: {
    width: '100%',
    height: 44,
    borderColor: '#e2e8f0',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#1e293b',
    backgroundColor: '#f8fafc',
  },
  gradientButton: {
    width: '100%',
    maxWidth: 380,
    borderRadius: 12,
    marginBottom: 16,
  },
  button: {
    width: '100%',
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  backButton: {
    marginBottom: 16,
  },
  backButtonText: {
    color: '#7c3aed',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  stepIndicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
    marginTop: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#e2e8f0',
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#38bdf8',
  },
  stepText: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 8,
  },
}); 