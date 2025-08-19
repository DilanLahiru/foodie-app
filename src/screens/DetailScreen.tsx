import React, { useLayoutEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Animated,
  ActivityIndicator,
  Platform,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';

// utils
import { getDeviceHeight, normalizeFontSize } from '../utils/Common';
import { Colors } from '../utils/Colors';
import { Fonts } from '../utils/Fonts';

// hooks
import { useAppDispatch, useAppSelector } from '../store/hooks';

const DetailScreen = () => {
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const selectMeal = useAppSelector(state => state.meals.selectedMeal);
  const scrollY = new Animated.Value(0);

  // Animation values
  const headerScale = scrollY.interpolate({
    inputRange: [-100, 0],
    outputRange: [1.5, 1],
    extrapolate: 'clamp',
  });

  const headerTranslateY = scrollY.interpolate({
    inputRange: [0, 180],
    outputRange: [0, -getDeviceHeight() * 0.2],
    extrapolate: 'clamp',
  });

  const contentTranslateY = scrollY.interpolate({
    inputRange: [0, 180],
    outputRange: [getDeviceHeight() * 0.4, 0],
    extrapolate: 'clamp',
  });

  if (!selectMeal) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header Image */}
      <Animated.Image
        source={{ uri: selectMeal.strMealThumb }}
        style={[
          styles.headerImage,
          {
            transform: [
              { scale: headerScale },
              { translateY: headerTranslateY }
            ]
          }
        ]}
      />
      <View style={styles.overlay} />

      {/* Header Buttons */}
      <View style={styles.headerButtons}>
        <TouchableOpacity 
          style={styles.iconButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-back" size={24} color={Colors.white} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="favorite-border" size={24} color={Colors.white} />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
        style={[
          styles.contentContainer,
          {
            transform: [{ translateY: contentTranslateY }]
          }
        ]}
      >
        <View style={styles.content}>
          {/* Title Section */}
          <View style={styles.titleSection}>
            <Text style={styles.title}>{selectMeal.strMeal}</Text>
            <View style={styles.tags}>
              <View style={styles.tag}>
                <Icon name="restaurant" size={16} color={Colors.primary} />
                <Text style={styles.tagText}>{selectMeal.strCategory}</Text>
              </View>
              <View style={styles.tag}>
                <Icon name="public" size={16} color={Colors.primary} />
                <Text style={styles.tagText}>{selectMeal.strArea}</Text>
              </View>
            </View>
          </View>

          {/* Ingredients Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Ingredients</Text>
            <View style={styles.ingredientsList}>
              {Array(8).fill(0)
                .map((_, index) => selectMeal[`strIngredient${index + 1}`])
                .filter(ingredient => ingredient)
                .map((ingredient, index) => (
                  <View key={index} style={styles.ingredientItem}>
                    <View style={styles.ingredientIcon}>
                      <Icon name="restaurant" size={20} color={Colors.primary} />
                    </View>
                    <View style={styles.ingredientInfo}>
                      <Text style={styles.ingredientName}>{ingredient}</Text>
                      <Text style={styles.ingredientMeasure}>
                        {selectMeal[`strMeasure${index + 1}`]}
                      </Text>
                    </View>
                  </View>
                ))}
            </View>
          </View>

          {/* Instructions Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Instructions</Text>
            <Text style={styles.instructions}>{selectMeal.strInstructions}</Text>
          </View>
        </View>
      </Animated.ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.startButton}>
          <Text style={styles.startButtonText}>Start Cooking</Text>
          <Icon name="arrow-forward" size={24} color={Colors.white} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  headerImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: getDeviceHeight() * 0.45,
    width: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
    height: getDeviceHeight() * 0.45,
  },
  headerButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 20 : StatusBar.currentHeight,
    zIndex: 1,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentContainer: {
    //flex: 1,
    backgroundColor: Colors.background,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 20,
  },
  content: {
    padding: 20,
    paddingBottom: 100,
  },
  titleSection: {
    marginBottom: 30,
  },
  title: {
    fontSize: normalizeFontSize(28),
    fontFamily: Fonts.fontBold,
    color: Colors.text,
    marginBottom: 15,
  },
  tags: {
    flexDirection: 'row',
    gap: 15,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    elevation: 5,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 5,
  },
  tagText: {
    fontSize: normalizeFontSize(14),
    fontFamily: Fonts.fontMedium,
    color: Colors.primary,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: normalizeFontSize(20),
    fontFamily: Fonts.fontBold,
    color: Colors.text,
    marginBottom: 20,
  },
  ingredientsList: {
    gap: 15,
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 15,
    borderRadius: 15,
    gap: 15,
    shadowColor: Colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  ingredientIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ingredientInfo: {
    flex: 1,
  },
  ingredientName: {
    fontSize: normalizeFontSize(16),
    fontFamily: Fonts.fontMedium,
    color: Colors.text,
  },
  ingredientMeasure: {
    fontSize: normalizeFontSize(14),
    fontFamily: Fonts.fontRegular,
    color: Colors.gray,
    marginTop: 4,
  },
  instructions: {
    fontSize: normalizeFontSize(14),
    fontFamily: Fonts.fontRegular,
    color: Colors.text,
    lineHeight: 24,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.white,
    padding: 20,
    paddingBottom: Platform.OS === 'ios' ? 34 : 20,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    shadowColor: Colors.text,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 10,
  },
  startButton: {
    backgroundColor: Colors.primary,
    height: 56,
    borderRadius: 28,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  startButtonText: {
    fontSize: normalizeFontSize(16),
    fontFamily: Fonts.fontBold,
    color: Colors.white,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
});

export default DetailScreen;