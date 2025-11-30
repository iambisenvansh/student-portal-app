// src/screens/SignupScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Button,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useTheme } from '@react-navigation/native';
import client from '../api/client';

export default function SignupScreen({ navigation }) {
  const { colors } = useTheme();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [type, setType] = useState('STUDENT'); // 👈 Role picker
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const handleSignup = async () => {
    setStatus('loading');
    setError('');

    try {
      const payload = {
        name,
        email,
        mobile,
        password,
        gender: 'MALE',
        department: 'CSE',
        type, // 👈 This sends selected role
      };

      console.log('Request Payload:', payload);

      const res = await client.post('/auth/signup', payload);

      console.log('Signup Success:', res.data);
      setStatus('success');

      alert("Account Created! Now login.");
      navigation.navigate('Login');
    } catch (err) {
      console.log('Signup error:', err?.response?.data || err.message);
      setStatus('error');

      setError(err?.response?.data?.message || "Signup failed");
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>

      <Text style={[styles.title, { color: colors.text }]}>
        Student Portal Sign Up
      </Text>

      <TextInput
        style={[styles.input, { color: colors.text }]}
        placeholder="Full Name"
        placeholderTextColor="#888"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={[styles.input, { color: colors.text }]}
        placeholder="Email"
        placeholderTextColor="#888"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={[styles.input, { color: colors.text }]}
        placeholder="Mobile"
        placeholderTextColor="#888"
        keyboardType="phone-pad"
        value={mobile}
        onChangeText={setMobile}
      />

      <TextInput
        style={[styles.input, { color: colors.text }]}
        placeholder="Password"
        placeholderTextColor="#888"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {/* 👇 ROLE Selection */}
      <Text style={[styles.label, { color: colors.text }]}>
        Select User Role:
      </Text>

      <View style={styles.roleRow}>
        {['STUDENT', 'TEACHER', 'ADMIN'].map((role) => (
          <TouchableOpacity
            key={role}
            style={[
              styles.roleBtn,
              type === role && styles.activeRoleBtn
            ]}
            onPress={() => setType(role)}
          >
            <Text
              style={[
                styles.roleText,
                type === role && styles.activeRoleText
              ]}
            >
              {role}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      {status === 'loading' ? (
        <ActivityIndicator color="#007bff" style={{ marginTop: 10 }} />
      ) : (
        <Button title="REGISTER" onPress={handleSignup} />
      )}

      <Text style={[styles.footer, { color: colors.text }]}>
        Already have an account?{' '}
        <Text
          style={styles.linkText}
          onPress={() => navigation.navigate('Login')}
        >
          Login Here
        </Text>
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 18, paddingTop: 60 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 16 },
  input: {
    borderWidth: 1,
    borderColor: '#bbb',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 10,
  },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 6 },
  roleRow: { flexDirection: 'row', marginBottom: 14 },
  roleBtn: {
    borderWidth: 1,
    borderColor: '#007bff',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
  },
  activeRoleBtn: {
    backgroundColor: '#007bff',
  },
  roleText: { fontSize: 12, color: '#007bff' },
  activeRoleText: { color: '#fff' },
  errorText: { color: 'red', marginBottom: 8, fontSize: 12 },
  footer: { textAlign: 'center', marginTop: 16 },
  linkText: {
    fontWeight: '700',
    color: '#007bff',
    textDecorationLine: 'underline',
  },
});
