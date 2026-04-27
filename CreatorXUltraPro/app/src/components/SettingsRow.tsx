// CreatorX Ultra Pro - Settings Row Component

import React from 'react';
import { View, Text, Switch, StyleSheet, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useDarkMode, useHaptics } from '../../hooks';
import { LayoutConstants } from '../../constants';

interface SettingsRowProps {
  label: string;
  value?: string | boolean;
  type: 'text' | 'toggle' | 'chevron' | 'action';
  onPress?: () => void;
  onToggle?: (value: boolean) => void;
  icon?: string;
}

export const SettingsRow: React.FC<SettingsRowProps> = ({
  label,
  value,
  type,
  onPress,
  onToggle,
  icon,
}) => {
  const { isDark } = useDarkMode();
  const { light } = useHaptics();

  const handlePress = async () => {
    await light();
    onPress?.();
  };

  const handleToggle = async (newValue: boolean) => {
    await light();
    onToggle?.(newValue);
  };

  return (
    <Pressable
      style={[styles.container, isDark && styles.containerDark]}
      onPress={type === 'chevron' || type === 'action' ? handlePress : undefined}
      disabled={type === 'toggle'}
    >
      {icon && <Text style={styles.icon}>{icon}</Text>}
      <Text style={[styles.label, isDark && styles.textDark]}>{label}</Text>
      <View style={styles.valueContainer}>
        {type === 'toggle' && (
          <Switch
            value={value as boolean}
            onValueChange={handleToggle}
            trackColor={{ false: '#E5E5EA', true: '#34C759' }}
            thumbColor="#FFFFFF"
          />
        )}
        {type === 'text' && (
          <Text style={[styles.value, isDark && styles.textSecondary]}>
            {value as string}
          </Text>
        )}
        {(type === 'chevron' || type === 'action') && (
          <Text style={[styles.chevron, isDark && styles.textSecondary]}>›</Text>
        )}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: LayoutConstants.borderRadius.medium,
    marginBottom: 8,
  },
  containerDark: {
    backgroundColor: '#1C1C1E',
  },
  icon: {
    fontSize: 20,
    marginRight: 12,
  },
  label: {
    flex: 1,
    fontSize: 16,
    color: '#000000',
  },
  textDark: {
    color: '#FFFFFF',
  },
  textSecondary: {
    color: '#8E8E93',
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  value: {
    fontSize: 15,
    color: '#8E8E93',
  },
  chevron: {
    fontSize: 24,
    color: '#8E8E93',
  },
});

export default SettingsRow;