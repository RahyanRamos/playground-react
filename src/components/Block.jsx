// src/components/Block.jsx
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export function Block({ concept, onPress, isSelected }) {
  const [toggled, setToggled] = useState(false);

  const scaleAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (concept.type !== 'hook') {
      pulseAnim.setValue(1);
      return;
    }

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.08,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ])
    );

    loop.start();

    return () => {
      loop.stop();
    };
  }, [concept.type, pulseAnim]);

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.96,
      useNativeDriver: true,
      friction: 4,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      friction: 4,
    }).start();
  };

  const handlePress = () => {
    if (concept.type === 'state') {
      setToggled((prev) => !prev);
    }
    if (onPress) onPress();
  };

  const combinedScale = Animated.multiply(scaleAnim, pulseAnim);

  const backgroundColor =
    concept.type === 'state' && toggled ? '#A3E635' : concept.color;

  const animatedStyle = {
    transform: [
      { scale: combinedScale },
      { rotateX: '12deg' },
      { rotateZ: isSelected ? '-2deg' : '2deg' },
    ],
  };

  return (
    <Pressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      style={styles.pressableContainer}
    >
      <Animated.View
        style={[
          styles.block,
          animatedStyle,
          {
            backgroundColor,
            borderColor: isSelected ? '#FACC15' : 'rgba(15,23,42,0.4)',
            borderWidth: isSelected ? 2 : 1,
          },
        ]}
      >
        <View style={styles.topLabelRow}>
          <Text style={styles.typeLabel}>
            {concept.type.toUpperCase()}
          </Text>

          {concept.type === 'props' && (
            <Text style={styles.propsArrows}>⇢ props</Text>
          )}
        </View>

        <View style={styles.centerContent}>
          <Text style={styles.title} numberOfLines={2}>
            {concept.title}
          </Text>
        </View>

        <Text style={styles.shortDescription} numberOfLines={2}>
          {concept.description}
        </Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressableContainer: {
    flex: 1,
    minWidth: 120,
    maxWidth: '50%',
    padding: 8,
  },
  block: {
    padding: 12,
    borderRadius: 16,
    justifyContent: 'space-between',
    height: 120,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  topLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  typeLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#0F172A',
    letterSpacing: 0.5,
  },
  propsArrows: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0F172A',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0B1120',
  },
  shortDescription: {
    fontSize: 11,
    color: '#0F172A',
    marginTop: 4,
  },
});