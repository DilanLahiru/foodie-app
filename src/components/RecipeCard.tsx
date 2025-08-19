import React, { useEffect } from 'react';
import { 
  Animated,
  TouchableOpacity, 
  Image, 
  Text, 
  View, 
  StyleSheet 
} from 'react-native';
import { getDeviceHeight, getDeviceWidth, normalizeFontSize, normalizeMarginTop } from '../utils/Common';
import { Colors } from '../utils/Colors';
import { Fonts } from '../utils/Fonts';

interface RecipeCardProps {
  meal: {
    idMeal: string;
    strMeal: string;
    strMealThumb: string;
    strArea: string;
    strCategory: string;
    strInstructions: string;
  };
  onPress: () => void;
}

const RecipeCard = ({ meal, onPress }: RecipeCardProps) => {
  const scaleAnim = new Animated.Value(1);
  const rotateAnim = new Animated.Value(0);

  const handlePressIn = () => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 0.95,
        useNativeDriver: true,
      }),
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      })
    ]).start();
  };

  const handlePressOut = () => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
      }),
      Animated.timing(rotateAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      })
    ]).start();
  };

  const animatedStyle = {
    transform: [
      { scale: scaleAnim },
      {
        rotate: rotateAnim.interpolate({
          inputRange: [0, 1],
          outputRange: ['0deg', '2deg']
        })
      }
    ]
  };

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={onPress}
    >
      <Animated.View style={[styles.container, animatedStyle]}>
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: meal.strMealThumb }}
            style={styles.image}
          />
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{meal.strCategory}</Text>
          </View>
        </View>
        <View style={styles.infoContainer}>
          <Text style={styles.title} numberOfLines={1}>{meal.strMeal}</Text>
          <View style={styles.locationContainer}>
            <Text style={styles.location}>{meal.strArea}</Text>
          </View>
            <Text numberOfLines={2} style={styles.description}>
                {meal.strInstructions.slice(0, 50)}...
            </Text>
        </View>
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: getDeviceWidth() * 0.45,
    backgroundColor: Colors.white,
    borderRadius: 16,
    marginHorizontal: 10,
    marginVertical: 20,
    shadowColor: Colors.border,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  imageContainer: {
    width: '100%',
    height: getDeviceHeight() * 0.15,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  categoryBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    color: Colors.white,
    fontSize: normalizeFontSize(10),
    fontFamily: Fonts.fontMedium,
  },
  infoContainer: {
    padding: 12,
  },
  title: {
    fontSize: normalizeFontSize(14),
    fontFamily: Fonts.fontBold,
    color: Colors.text,
    marginBottom: 4,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  location: {
    fontSize: normalizeFontSize(12),
    fontFamily: Fonts.fontMedium,
    color: Colors.gray,
  },
  description: {
    fontSize: normalizeFontSize(10),
    fontFamily: Fonts.fontMedium,
    color: Colors.text,
    marginTop: normalizeMarginTop(5),
  },
});

export default RecipeCard;