// src/screens/TeacherHomeScreen.js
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
import client from '../api/client';
import ThemeToggle from '../components/ThemeToggle';

export default function TeacherHomeScreen({ route }) {
  const { colors } = useTheme();
  const { token, user } = route.params;

  const [studentId, setStudentId] = useState('');
  const [points, setPoints] = useState('');
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  const authHeader = {
    headers: { Authorization: `Bearer ${token}` },
  };

  const handleUpdatePoints = async () => {
    setMsg('');

    if (!studentId || !points) {
      setMsg('Please enter student ID and points');
      return;
    }

    try {
      setLoading(true);
      const res = await client.post(
        `/teacher/students/${studentId}/points`,
        null,
        {
          ...authHeader,
          params: { points: Number(points) },
        }
      );
      setMsg(`Updated: ${res.data.name} now has ${res.data.points} points`);
    } catch (err) {
      console.error('Update points error:', err?.response || err.message);
      if (err.response && err.response.data) {
        setMsg(
          err.response.data.message ||
            err.response.data.error ||
            'Failed to update points (API error)'
        );
      } else {
        setMsg('Teacher points API not ready / network error (demo only).');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.headerRow}>
        <View>
          <Text style={[styles.title, { color: colors.text }]}>
            Welcome, {user.name}
          </Text>
          <Text style={{ color: colors.text, fontSize: 12 }}>
            Role: {user.type}
          </Text>
        </View>
        <ThemeToggle />
      </View>

      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Assign / Update Student Points
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Student ID (from DB / ranklist)"
        keyboardType="numeric"
        value={studentId}
        onChangeText={setStudentId}
      />

      <TextInput
        style={styles.input}
        placeholder="Points"
        keyboardType="numeric"
        value={points}
        onChangeText={setPoints}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleUpdatePoints}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>UPDATE POINTS</Text>
        )}
      </TouchableOpacity>

      {msg ? <Text style={styles.message}>{msg}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, paddingTop: 40 },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: { fontSize: 20, fontWeight: '700' },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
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
    backgroundColor: '#28a745',
    paddingVertical: 10,
    borderRadius: 4,
    alignItems: 'center',
    marginTop: 4,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  message: {
    marginTop: 12,
    fontSize: 13,
  },
});
