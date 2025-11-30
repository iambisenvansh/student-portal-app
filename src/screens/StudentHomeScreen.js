// src/screens/StudentHomeScreen.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { useTheme } from '@react-navigation/native';
import client from '../api/client';
import ThemeToggle from '../components/ThemeToggle';

const DEMO_COURSES = [
  { id: 1, code: 'CSE101', name: 'Intro to Programming', description: 'Basics of C / Java' },
  { id: 2, code: 'CSE205', name: 'Data Structures', description: 'Stacks, Queues, Trees' },
];

export default function StudentHomeScreen({ route }) {
  const { colors } = useTheme();
  const { token, user } = route.params;   // { id, name, email, type }

  const [rankList, setRankList] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loadingRank, setLoadingRank] = useState(false);
  const [loadingCourses, setLoadingCourses] = useState(false);
  const [error, setError] = useState('');

  const authHeader = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const fetchRankList = async () => {
    try {
      setLoadingRank(true);
      setError('');

      const res = await client.get('/user/ranklist', authHeader);
      setRankList(res.data || []);
    } catch (err) {
      console.error('Ranklist error:', err?.response || err.message);
      setError('Failed to load rank list. Showing latest stored data.');
      // Optional: yahan bhi demo data rakh sakte ho agar chaho
    } finally {
      setLoadingRank(false);
    }
  };

  const fetchCourses = async () => {
    try {
      setLoadingCourses(true);
      setError(prev => prev); // keep previous

      const res = await client.get('/courses', authHeader);
      setCourses(res.data || []);
    } catch (err) {
      console.error('Courses error:', err?.response || err.message);
      setError(prev => prev || 'Courses API not ready – showing demo courses.');
      // Demo fallback
      setCourses(DEMO_COURSES);
    } finally {
      setLoadingCourses(false);
    }
  };

  useEffect(() => {
    fetchRankList();
    fetchCourses();
  }, []);

  const renderRankItem = ({ item, index }) => {
    const isMe = item.email === user.email;
    return (
      <View
        style={[
          styles.row,
          isMe && { backgroundColor: '#d1e7ff' },
        ]}
      >
        <Text style={styles.cell}>{index + 1}</Text>
        <Text style={styles.cell}>{item.name}</Text>
        <Text style={styles.cell}>{item.points}</Text>
      </View>
    );
  };

  const renderCourseItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>
        {item.code} - {item.name}
      </Text>
      {item.description ? (
        <Text style={styles.cardDesc}>{item.description}</Text>
      ) : null}
    </View>
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingBottom: 24 }}
    >
      {/* Header */}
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

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      {/* Rank List */}
      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Rank List
      </Text>
      {loadingRank ? (
        <ActivityIndicator />
      ) : (
        <View style={styles.table}>
          <View style={[styles.row, styles.headerRowTable]}>
            <Text style={[styles.cell, styles.headerText]}>Rank</Text>
            <Text style={[styles.cell, styles.headerText]}>Name</Text>
            <Text style={[styles.cell, styles.headerText]}>Points</Text>
          </View>
          <FlatList
            data={rankList}
            keyExtractor={(item, index) => String(item.id ?? index)}
            renderItem={renderRankItem}
            scrollEnabled={false}
          />
        </View>
      )}

      {/* Courses */}
      <Text style={[styles.sectionTitle, { color: colors.text, marginTop: 20 }]}>
        Available Courses
      </Text>
      {loadingCourses ? (
        <ActivityIndicator />
      ) : (
        <FlatList
          data={courses}
          keyExtractor={(item, index) => String(item.id ?? index)}
          renderItem={renderCourseItem}
          scrollEnabled={false}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  errorText: {
    color: 'red',
    marginBottom: 8,
    fontSize: 12,
  },
  table: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerRowTable: {
    backgroundColor: '#007bff22',
  },
  cell: {
    flex: 1,
    fontSize: 12,
  },
  headerText: {
    fontWeight: '700',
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
