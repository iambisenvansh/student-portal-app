// src/components/ThemeToggle.js
import React from 'react';
import { View, Text, Switch } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '../store/themeSlice';
import { useTheme } from '@react-navigation/native';

export default function ThemeToggle() {
  const dispatch = useDispatch();
  const mode = useSelector((state) => state.theme.mode);
  const { colors } = useTheme();

  const isDark = mode === 'dark';

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 8 }}>
      <Text style={{ color: colors.text, marginRight: 4 }}>
        {isDark ? 'Dark' : 'Light'}
      </Text>
      <Switch
        value={isDark}
        onValueChange={() => dispatch(toggleTheme())}
      />
    </View>
  );
}
    