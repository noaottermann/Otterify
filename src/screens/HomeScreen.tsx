import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AnimatedIcon } from '@/components/animated-icon';
import { MiniToolCard } from '@/components/MiniToolCard';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { SymbolView } from 'expo-symbols';

type MiniTool = {
  id: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
  route?: string;
};

// Simple icon component to avoid symbol type issues
const ToolIcon: React.FC<{ name: string }> = ({ name }) => {
  return (
    <ThemedView style={styles.iconContainer}>
      <SymbolView
        name={name as any}
        size={24}
      />
    </ThemedView>
  );
};

const MINI_TOOLS: MiniTool[] = [
  {
    id: 'timer',
    title: 'Chronomètre',
    description: 'Comptez le temps avec précision',
    icon: <ToolIcon name="timer" />,
    route: '/timer',
  },
  {
    id: 'calculator',
    title: 'Calculatrice',
    description: 'Effectuez des calculs rapides',
    icon: <ToolIcon name="calculator" />,
    route: '/calculator',
  },
  {
    id: 'notes',
    title: 'Notes',
    description: 'Prenez des notes simples',
    icon: <ToolIcon name="pencil" />,
    route: '/notes',
  },
  {
    id: 'quotes',
    title: 'Citations',
    description: 'Découvrez des citations inspirantes',
    icon: <ToolIcon name="quote.bubble" />,
    route: '/quotes',
  },
  {
    id: 'todo',
    title: 'Tâches',
    description: 'Gérez vos tâches quotidiennes',
    icon: <ToolIcon name="checklist" />,
    route: '/todo',
  },
  {
    id: 'flashcards',
    title: 'Flashcards',
    description: 'Apprenez avec des cartes mémoire',
    icon: <ToolIcon name="creditcard" />,
    route: '/flashcards',
  },
];

export const HomeScreen: React.FC = () => {
  const renderTool = ({ item }: { item: MiniTool }) => (
    <MiniToolCard
      title={item.title}
      description={item.description}
      icon={item.icon}
      onPress={() => {
        // Navigation will be handled via expo-router
      }}
    />
  );

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedView style={styles.heroSection}>
          <AnimatedIcon />
          <ThemedText type="title" style={styles.title}>
            Bienvenue sur Otterify
          </ThemedText>
          <ThemedText style={styles.subtitle}>
            Petits outils utiles au quotidien
          </ThemedText>
        </ThemedView>

        <FlatList
          data={MINI_TOOLS}
          renderItem={renderTool}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </SafeAreaView>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    opacity: 0.7,
    marginTop: Spacing.two,
  },
  listContent: {
    gap: Spacing.three,
    alignSelf: 'stretch',
    paddingBottom: BottomTabInset + Spacing.four,
  },
  iconContainer: {
    marginTop: 4,
  },
});