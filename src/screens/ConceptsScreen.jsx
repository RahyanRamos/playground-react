// src/screens/ConceptsScreen.jsx
import React, { useMemo } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  FlatList,
  Pressable,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { concepts } from '../data/concepts';

export function ConceptsScreen() {
  const navigation = useNavigation();

  const sortedConcepts = useMemo(
    () => [...concepts].sort((a, b) => a.title.localeCompare(b.title)),
    []
  );

  const handleGoToPlayground = (concept) => {
    navigation.navigate('Playground', {
      initialConceptId: concept.id,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Lista de Conceitos</Text>
          <Text style={styles.subtitle}>
            Veja rapidamente o que cada bloco representa e depois abra o
            Playground já focado em um conceito específico.
          </Text>
        </View>

        <FlatList
          data={sortedConcepts}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <Pressable
              style={({ pressed }) => [
                styles.card,
                { borderLeftColor: item.color },
                pressed && styles.cardPressed,
              ]}
              onPress={() => handleGoToPlayground(item)}
            >
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDescription} numberOfLines={2}>
                {item.description}
              </Text>
              <View style={styles.cardFooterRow}>
                <View
                  style={[
                    styles.typePill,
                    { backgroundColor: `${item.color}33` },
                  ]}
                >
                  <Text style={styles.typePillText}>
                    {item.type.toUpperCase()}
                  </Text>
                </View>
                <Text style={styles.linkText}>Ver no Playground →</Text>
              </View>
            </Pressable>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#020617',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F9FAFB',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  listContent: {
    paddingBottom: 16,
    gap: 10,
  },
  card: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1F2937',
    borderLeftWidth: 4,
    padding: 12,
    backgroundColor: '#020617',
  },
  cardPressed: {
    backgroundColor: '#020617',
    opacity: 0.8,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#E5E7EB',
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 8,
  },
  cardFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  typePill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  typePillText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#020617',
  },
  linkText: {
    fontSize: 11,
    color: '#38BDF8',
    fontWeight: '600',
  },
});