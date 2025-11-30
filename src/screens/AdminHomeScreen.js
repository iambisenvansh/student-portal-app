// src/screens/AdminHomeScreen.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { useTheme } from '@react-navigation/native';
import client from '../api/client';
import ThemeToggle from '../components/ThemeToggle';

export default function AdminHomeScreen({ route }) {
  const { colors } = useTheme();
  const { token, user } = route.params;

  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [courses, setCourses] = useState([]);
  const [loadingList, setLoadingList] = useState(false);
  const [loadingSave, setLoadingSave] = useState(false);
  const [msg, setMsg] = useState('');

  const authHeader = {
    headers: { Authorization: `Bearer ${token}` },
  };

  const loadCourses = async () => {
    try {
      setLoadingList(true);
      setMsg('');
      const res = await client.get('/admin/courses', authHeader);
      setCourses(res.data || []);
    } catch (err) {
      console.error('Admin load courses error:', err?.response || err.message);
      setMsg('Course API not fully ready – using latest / demo data.');
      // Optional: yahan bhi StudentHomeScreen ke demo courses use kar sakte ho
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const handleAddCourse = async () => {
    setMsg('');

    if (!code || !name) {
      setMsg('Course code and name required');
      return;
    }

    try {
      setLoadingSave(true);
      await client.post(
        '/admin/courses',
        { code, name, description: desc },
        authHeader
      );
      setMsg('Course created');
      setCode('');
      setName('');
      setDesc('');
      loadCourses();
    } catch (err) {
      console.error('Create course error:', err?.response || err.message);
      if (err.response && err.response.data) {
        setMsg(
          err.response.data.message ||
            err.response.data.error ||
            'Failed to create course (API error)'
        );
      } else {
        setMsg('Admin course API not ready / network error.');
      }
    } finally {
      setLoadingSave(false);
    }
  };

  const renderCourseItem = ({ item, index }) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>
        {(item.code || `C-${index + 1}`)} - {item.name}
      </Text>
      {item.description ? (
        <Text style={styles.cardDesc}>{item.description}</Text>
      ) : null}
    </View>
  );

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
        Add New Course
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Course code (e.g. CSE101)"
        value={code}
        onChangeText={setCode}
      />

      <TextInput
        style={styles.input}
        placeholder="Course name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Description (optional)"
        value={desc}
        onChangeText={setDesc}
        multiline
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleAddCourse}
        disabled={loadingSave}
      >
        {loadingSave ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>CREATE COURSE</Text>
        )}
      </TouchableOpacity>

      {msg ? <Text style={styles.message}>{msg}</Text> : null}

      <Text
        style={[
          styles.sectionTitle,
          { color: colors.text, marginTop: 20 },
        ]}
      >
        Existing Courses
      </Text>

      {loadingList ? (
        <ActivityIndicator />
      ) : (
        <FlatList
          data={courses}
          keyExtractor={(item, index) => String(item.id ?? index)}
          renderItem={renderCourseItem}
        />
      )}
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
  sectionTitle: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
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
  message: {
    marginTop: 8,
    fontSize: 13,
  },
  card: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    padding: 8,
    marginBottom: 8,
    backgroundColor: '#f7f9ff',
  },
  cardTitle: {
    fontWeight: '600',
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 12,
    color: '#555',
  },
});
