// src/screens/SignupScreen.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../navigation/AuthStack';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../App';
import { registerUser } from '../api/auth';

type SignupScreenNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Signup'>;

const SignupScreen = () => {
  const navigation = useNavigation<SignupScreenNavigationProp>();
  const { login } = useAuth(); // keep if you’ll auto-login later

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName]   = useState('');
  const [mobileNumber, setMobileNumber] = useState(''); // keep as string for input
  const [address, setAddress]     = useState('');
  const [email, setEmail]         = useState('');
  const [password, setPassword]   = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<'BUYER' | 'SELLER'>('BUYER'); // <-- role selector
  const [submitting, setSubmitting] = useState(false);

  const handleSignup = async () => {
    if (!firstName || !lastName || !mobileNumber || !address || !email || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    try {
      setSubmitting(true);

      // If backend expects number: Number(mobileNumber)
      // If you ever get a 400/DB error for mobile type, change back to: mobileNumber
      const payload = {
        email,
        password,
        firstName,
        lastName,
        mobileNumber: Number(mobileNumber),
        address,
        role, // <-- BUYER or SELLER
      };

      await registerUser(payload);

      Alert.alert('Success', 'Account created successfully!', [
        { text: 'OK', onPress: () => navigation.navigate('Login') }
      ]);
    } catch (e: any) {
      const data = e?.response?.data;
      const msg = data?.errorMessage || data?.message || e?.message || 'Signup failed';
      Alert.alert('Error', msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>LOGO</Text>
      <View style={styles.formContainer}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>
          Create your account as a buyer or seller.
        </Text>

        {/* Role selector */}
        <View style={styles.roleRow}>
          <TouchableOpacity
            style={[styles.roleBtn, role === 'BUYER' && styles.roleBtnActive]}
            onPress={() => setRole('BUYER')}
          >
            <Text style={[styles.roleText, role === 'BUYER' && styles.roleTextActive]}>Buyer</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.roleBtn, role === 'SELLER' && styles.roleBtnActive]}
            onPress={() => setRole('SELLER')}
          >
            <Text style={[styles.roleText, role === 'SELLER' && styles.roleTextActive]}>Seller</Text>
          </TouchableOpacity>
        </View>

        {/* Names */}
        <Text style={styles.label}>First name</Text>
        <TextInput
          placeholder="Enter first name"
          placeholderTextColor="#999"
          style={styles.input}
          value={firstName}
          onChangeText={setFirstName}
        />
        <Text style={styles.label}>Last name</Text>
        <TextInput
          placeholder="Enter last name"
          placeholderTextColor="#999"
          style={styles.input}
          value={lastName}
          onChangeText={setLastName}
        />

        {/* Mobile */}
        <Text style={styles.label}>Mobile number</Text>
        <TextInput
          placeholder="Enter mobile number"
          placeholderTextColor="#999"
          style={styles.input}
          value={mobileNumber}
          onChangeText={setMobileNumber}
          keyboardType="phone-pad"
        />

        {/* Address */}
        <Text style={styles.label}>Address</Text>
        <TextInput
          placeholder="Enter address"
          placeholderTextColor="#999"
          style={styles.input}
          value={address}
          onChangeText={setAddress}
        />

        {/* Email */}
        <Text style={styles.label}>Email address</Text>
        <TextInput
          placeholder="Enter email address"
          placeholderTextColor="#999"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {/* Password */}
        <Text style={styles.label}>Create password</Text>
        <TextInput
          placeholder="Create password"
          placeholderTextColor="#999"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />
        <Text style={styles.label}>Confirm password</Text>
        <TextInput
          placeholder="Confirm password"
          placeholderTextColor="#999"
          secureTextEntry
          style={styles.input}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />

        <TouchableOpacity
          style={[styles.button, submitting && { opacity: 0.7 }]}
          onPress={handleSignup}
          disabled={submitting}
        >
          <Text style={styles.buttonText}>
            {submitting ? 'Creating...' : 'Create Account'}
          </Text>
        </TouchableOpacity>

        <Text style={styles.footerText}>
          Already have an account?{' '}
          <Text style={styles.link} onPress={() => navigation.navigate('Login')}>
            Login
          </Text>
        </Text>
      </View>
    </View>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1D6D99',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginBottom: 40 },
  formContainer: { backgroundColor: '#fff', width: '90%', borderRadius: 10, padding: 20, elevation: 5 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 8, color: '#000' },
  subtitle: { fontSize: 12, color: '#777', marginBottom: 16 },
  label: { fontSize: 12, color: '#555', marginBottom: 4, marginTop: 8 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 5, padding: 12, marginBottom: 12, color: '#000' },
  button: { backgroundColor: '#1D6D99', padding: 15, borderRadius: 5, alignItems: 'center', marginBottom: 16 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  footerText: { fontSize: 12, textAlign: 'center' },
  link: { color: '#1D6D99' },

  roleRow: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  roleBtn: { flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 6, paddingVertical: 10, alignItems: 'center' },
  roleBtnActive: { borderColor: '#1D6D99', backgroundColor: '#E7F4FA' },
  roleText: { color: '#333', fontWeight: '500' },
  roleTextActive: { color: '#1D6D99', fontWeight: '700' },
});
