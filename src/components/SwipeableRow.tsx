import React, { useRef } from 'react';
import {
  View,
  Text,
  Animated,
  PanResponder,
  Dimensions,
  TouchableOpacity
} from 'react-native';
import { getTripHistoryStyles, useThemedStyles } from '../styles';
import { useTranslation } from '../hooks/useLanguage';
import type { SwipeableRowProps } from '../types';

const SwipeableRow: React.FC<SwipeableRowProps> = ({ children, onDelete, index, onContentPress, disabled = false }) => {
  // Get themed styles that automatically update when system theme changes
  const TripHistoryStyles = useThemedStyles(getTripHistoryStyles);
  
  // Get language strings that automatically update when language changes
  const { strings: t } = useTranslation();
  
  const translateX = useRef(new Animated.Value(0)).current;
  const screenWidth = Dimensions.get('window').width;
  const revealThreshold = -60;
  const deleteThreshold = -150;

  function resetPosition(): void {
    Animated.spring(translateX, {
      toValue: 0,
      useNativeDriver: true,
    }).start();
  }

  function handleContentPress(): void {
    // Check if delete button is revealed
    const currentValue = (translateX as any)._value;
    if (currentValue < -10) {
      // Reset position if swiped
      resetPosition();
    } else if (onContentPress) {
      // Normal tap behavior
      onContentPress();
    }
  }
  
  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: (evt, gestureState) => {
      return !disabled && Math.abs(gestureState.dx) > 5;
    },
    onMoveShouldSetPanResponder: (evt, gestureState) => {
      return !disabled && Math.abs(gestureState.dx) > 5 && Math.abs(gestureState.dx) > Math.abs(gestureState.dy);
    },
    onPanResponderGrant: (evt, gestureState) => {
    },
    onPanResponderMove: (evt, gestureState) => {
      if (gestureState.dx < 0) {
        translateX.setValue(Math.max(gestureState.dx, -200));
      }
    },
    onPanResponderRelease: (evt, gestureState) => {
      if (gestureState.dx < deleteThreshold) {
        // Continue swiping far enough triggers delete
        Animated.timing(translateX, {
          toValue: -screenWidth,
          duration: 300,
          useNativeDriver: true,
        }).start(() => {
          onDelete(index);
        });
      } else if (gestureState.dx < revealThreshold) {
        // Swipe enough to reveal delete button and snap to it
        Animated.spring(translateX, {
          toValue: -80,
          useNativeDriver: true,
        }).start();
      } else {
        // Not swiped enough, snap back to original position
        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: true,
        }).start();
      }
    },
    onPanResponderTerminate: (evt, gestureState) => {
      Animated.spring(translateX, {
        toValue: 0,
        useNativeDriver: true,
      }).start();
    },
  });

  const handleDeleteButtonPress = function(): void {
    // Animate to delete position and trigger delete
    Animated.timing(translateX, {
      toValue: -screenWidth,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      onDelete(index);
    });
  };

  return (
    <View style={TripHistoryStyles.swipeContainer}>
      <View style={TripHistoryStyles.deleteBackground}>
        <TouchableOpacity 
          style={TripHistoryStyles.deleteButton}
          onPress={handleDeleteButtonPress}
          activeOpacity={0.7}
        >
          <Text style={TripHistoryStyles.deleteText}>{t.delete}</Text>
        </TouchableOpacity>
      </View>
      <Animated.View
        style={[
          TripHistoryStyles.swipeableContent,
          {
            transform: [{ translateX }],
          },
        ]}
        {...panResponder.panHandlers}
      >
        <TouchableOpacity
          onPress={handleContentPress}
          activeOpacity={0.7}
          style={{ flex: 1 }}
        >
          {children}
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

export default SwipeableRow;
