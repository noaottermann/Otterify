import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

type MiniToolCardProps = {
  title: string;
  description: string;
  icon?: React.ReactNode;
  onPress?: () => void;
};

export const MiniToolCard: React.FC<MiniToolCardProps> = ({
  title,
  description,
  icon,
  onPress,
}) => {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => pressed && styles.pressed}>
      <ThemedView type="backgroundElement" style={styles.card}>
        {icon && <ThemedView style={styles.icon}>{icon}</ThemedView>}
        <ThemedView style={styles.content}>
          <ThemedText type="subtitle">{title}</ThemedText>
          <ThemedText style={styles.description} themeColor="textSecondary">
            {description}
          </ThemedText>
        </ThemedView>
      </ThemedView>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  pressed: {
    opacity: 0.85,
  },
  icon: {
    marginTop: 4,
  },
  content: {
    flex: 1,
  },
  description: {
    marginTop: 4,
  },
});