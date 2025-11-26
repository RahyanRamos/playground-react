// src/screens/PlaygroundScreen.jsx
import React, { useEffect, useMemo, useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  FlatList,
  ScrollView,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { concepts } from '../data/concepts';
import { Block } from '../components/Block';

export function PlaygroundScreen() {
  const route = useRoute();
  const initialConceptId = route.params?.initialConceptId;

  const [selectedConcept, setSelectedConcept] = useState(null);

  const sortedConcepts = useMemo(
    () => [...concepts].sort((a, b) => a.title.localeCompare(b.title)),
    []
  );

  useEffect(() => {
    if (!initialConceptId) return;
    const found = concepts.find((c) => c.id === initialConceptId);
    if (found) {
      setSelectedConcept(found);
    }
  }, [initialConceptId]);

  const handleSelectConcept = (concept) => {
    setSelectedConcept(concept);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Playground de Blocos</Text>
          <Text style={styles.subtitle}>
            Toque em um bloco para ver o conceito em destaque e um
            snippet de código. O bloco de state muda de cor quando
            você toca nele.
          </Text>
        </View>

        <View style={styles.playgroundContainer}>
          <FlatList
            data={sortedConcepts}
            keyExtractor={(item) => item.id}
            numColumns={2}
            contentContainerStyle={styles.blocksList}
            renderItem={({ item }) => (
              <Block
                concept={item}
                onPress={() => handleSelectConcept(item)}
                isSelected={selectedConcept?.id === item.id}
              />
            )}
          />
        </View>

        <View style={styles.infoPanel}>
          {selectedConcept ? (
            <>
              <View style={styles.infoHeaderRow}>
                <View
                  style={[
                    styles.infoColorDot,
                    { backgroundColor: selectedConcept.color },
                  ]}
                />
                <Text style={styles.infoTitle}>
                  {selectedConcept.title}
                </Text>
              </View>

              <Text style={styles.infoDescription}>
                {selectedConcept.detail}
              </Text>

              <Text style={styles.codeLabel}>Exemplo de código</Text>
              <ScrollView
                style={styles.codeBox}
                contentContainerStyle={{ padding: 10 }}
                horizontal={false}
              >
                <Text style={styles.codeText}>
                  {selectedConcept.exampleCode}
                </Text>
              </ScrollView>
            </>
          ) : (
            <View style={styles.infoEmptyState}>
              <Text style={styles.infoEmptyTitle}>
                Toque em um bloco para começar
              </Text>
              <Text style={styles.infoEmptyDescription}>
                Escolha um conceito no playground acima para ver uma
                explicação rápida e um exemplo de código que você pode
                usar no seu próprio app.
              </Text>
            </View>
          )}
        </View>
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
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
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
  playgroundContainer: {
    flex: 1,
    paddingHorizontal: 8,
    paddingTop: 4,
  },
  blocksList: {
    paddingBottom: 8,
  },
  infoPanel: {
    borderTopWidth: 1,
    borderTopColor: '#111827',
    backgroundColor: '#020617',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 14,
  },
  infoHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  infoColorDot: {
    width: 12,
    height: 12,
    borderRadius: 999,
    marginRight: 8,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F9FAFB',
  },
  infoDescription: {
    fontSize: 12,
    color: '#E5E7EB',
    marginBottom: 8,
  },
  codeLabel: {
    fontSize: 11,
    color: '#9CA3AF',
    marginBottom: 4,
    fontWeight: '600',
  },
  codeBox: {
    maxHeight: 160,
    borderRadius: 10,
    backgroundColor: '#020617',
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  codeText: {
    fontSize: 11,
    color: '#E5E7EB',
    fontFamily: 'monospace',
  },
  infoEmptyState: {
    paddingVertical: 12,
  },
  infoEmptyTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#E5E7EB',
    marginBottom: 4,
  },
  infoEmptyDescription: {
    fontSize: 12,
    color: '#9CA3AF',
  },
});