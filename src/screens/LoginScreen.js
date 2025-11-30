// src/screens/LoginScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useTheme } from '@react-navigation/native';
import client from '../api/client';           // axios instance (baseURL = http://localhost:8080/api)
import ThemeToggle from '../components/ThemeToggle';

export default function LoginScreen({ navigation }) {
  const { colors } = useTheme();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    setError('');

    if (!email || !password) {
      setError('Please enter email and password');
      return;
    }

    try {
      setLoading(true);

      const res = await client.post('/auth/login', { email, password });

      console.log('Login success response:', res.data);

      // ---- destructure backend response ----
      const {
        jwt,
        token,
        accessToken,
        id,
        name,
        email: userEmail,
        type,
      } = res.data;

      const authToken = token || jwt || accessToken;

      if (!authToken) {
        setError('Login successful but token missing in response');
        return;
      }

      const userPayload = {
        id,
        name,
        email: userEmail,
        type,
      };

      // ---- role based navigation ----
      if (type === 'ADMIN') {
        navigation.replace('AdminHome', {
          token: authToken,
          user: userPayload,
        });
      } else if (type === 'TEACHER') {
        navigation.replace('TeacherHome', {
          token: authToken,
          user: userPayload,
        });
      } else {
        // default STUDENT
        navigation.replace('StudentHome', {
          token: authToken,
          user: userPayload,
        });
      }
    } catch (err) {
      console.error('Login error:', err?.response || err.message);

      if (err.response && err.response.data) {
        const msg =
          err.response.data.message ||
          err.response.data.error ||
          JSON.stringify(err.response.data);
        setError(msg);
      } else {
        setError('Network error. Please check if backend is running.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoToSignup = () => {
    navigation.navigate('Signup');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top bar with title + theme toggle */}
      <View style={styles.headerRow}>
        <Text style={[styles.title, { color: colors.text }]}>Login</Text>
        <ThemeToggle />
      </View>

      <TextInput
        style={[styles.input, { color: colors.text }]}
        placeholder="Email"
        placeholderTextColor="#888"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={[styles.input, { color: colors.text }]}
        placeholder="Password"
        placeholderTextColor="#888"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {error ? <Text style={styles.errorText}>Error: {error}</Text> : null}

      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>LOGIN</Text>
        )}
      </TouchableOpacity>

      <Text style={[styles.footerText, { color: colors.text }]}>
        Don&apos;t have an account?{' '}
        <Text style={styles.linkText} onPress={handleGoToSignup}>
          Create one
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 80,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 6,
    marginBottom: 10,
    fontSize: 14,
    backgroundColor: '#eef4ff',
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    borderRadius: 4,
    alignItems: 'center',
    marginTop: 4,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  errorText: {
    color: 'red',
    marginBottom: 8,
    fontSize: 12,
  },
  footerText: {
    marginTop: 12,
    textAlign: 'center',
    fontSize: 13,
  },
  linkText: {
    color: '#007bff',
    fontWeight: '600',
  },
});
