import {
  Image,
  StyleSheet,
  Text,
  View,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import React, {useEffect, useState} from 'react';

// components
import MainContainer from '../components/MainContainer';
import CustomInput from '../components/CustomInput';

// assets
import {images} from '../assets/images';

// utils
import {
  getDeviceHeight,
  getDeviceWidth,
  normalizeFontSize,
  normalizeMarginTop,
} from '../utils/Common';
import {Fonts} from '../utils/Fonts';
import {Colors} from '../utils/Colors';

// hook
import {useAppDispatch, useAppSelector} from '../store/hooks';

// slice
import {fetchCategories} from '../features/category/categorySlice';
import {fetchMeals} from '../features/meal/mealSlice';
import {fetchSelectedMeal} from '../features/meal/mealSlice';

// types
import {Category} from '../types/categoryPropType';
import {Meal} from '../types/mealPropTypes';

// components
import RecipeCard from '../components/RecipeCard';
import CategoryCard from '../components/CategoryCard';
import { navigate } from '../navigation/NavigationUtil';

const HomeScreen = () => {
  const dispatch = useAppDispatch();
  const categories: Category[] = useAppSelector(
    state => state.category.categories,
  );
  const meals: Meal[] = useAppSelector(state => state.meals.meals);

  const [searchText, setSearchText] = useState('a');

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchMeals(searchText));
  }, [dispatch]);

  const handleMealPress = (mealId: string) => {
    dispatch(fetchSelectedMeal(mealId));
    setTimeout(() => {
      navigate('Detail');
    }, 2000);
  };

  const handleSearchChange = (text: string) => {
    setSearchText(text);
  };

  return (
    <MainContainer>
      <KeyboardAvoidingView style={{flex: 1}} behavior="padding">
        <View style={styles.headerContainer}>
          <View style={styles.headerSection}>
            <View style={styles.welcomeContainer}>
              <Text style={styles.welcomeText}>Welcome</Text>
              <Text style={styles.welcomeTextSub}>
                What are you cooking today?
              </Text>
            </View>
            <View style={styles.userContainer}>
              <Image source={images.user} style={styles.userImage} />
            </View>
          </View>
          <View style={styles.searchContainer}>
            <CustomInput
              placeholderText="Search..."
              onChangeText={text => handleSearchChange(text)}
              value={searchText}
              keyboardType="default"
              width={getDeviceWidth() * 0.7}
              height={getDeviceHeight() * 0.07}
              borderColor={Colors.border}
              borderRadius={15}
              marginTop={10}
            />
            <Image source={images.filter} style={styles.filterIcon} />
          </View>
        </View>
        <View style={styles.contentContainer}>
          <View style={styles.categoryContainer}>
            <Text style={styles.categoryTitle}>Categories</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryList}>
              {categories.map(category => (
                <CategoryCard
                  key={category.idCategory}
                  category={category}
                />
              ))}
            </ScrollView>
          </View>
          <View style={styles.recipeContainer}>
            <Text style={styles.categoryTitle}>New Recipes</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryList}>
              {meals.map(meal => (
                <RecipeCard
                  key={meal.idMeal}
                  meal={meal}
                  onPress={() => handleMealPress(meal.idMeal)}
                />
              ))}
            </ScrollView>
          </View>
        </View>
      </KeyboardAvoidingView>
    </MainContainer>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  headerContainer: {
    width: getDeviceWidth(),
    height: getDeviceHeight() * 0.28,
    justifyContent: 'flex-start',
    paddingTop: normalizeMarginTop(20),
    //backgroundColor: 'red',
    alignItems: 'center',
  },
  headerSection: {
    width: getDeviceWidth() - 40,
    height: getDeviceHeight() * 0.1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    //backgroundColor: 'blue',
  },
  welcomeContainer: {
    width: getDeviceWidth() * 0.65,
    height: getDeviceHeight() * 0.1,
    //backgroundColor: 'pink',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  welcomeText: {
    fontSize: normalizeFontSize(22),
    fontFamily: Fonts.fontBold,
    color: Colors.text,
  },
  welcomeTextSub: {
    fontSize: normalizeFontSize(13),
    fontFamily: Fonts.fontMedium,
    color: Colors.text,
    marginTop: normalizeMarginTop(5),
  },
  userContainer: {
    width: getDeviceHeight() * 0.08,
    height: getDeviceHeight() * 0.08,
    borderRadius: 20,
    backgroundColor: Colors.secondary,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userImage: {
    width: '60%',
    height: '120%',
    marginBottom: 10,
  },
  searchContainer: {
    width: getDeviceWidth() * 0.9,
    height: getDeviceHeight() * 0.1,
    //backgroundColor: Colors.secondary,
    alignItems: 'center',
    justifyContent: 'space-around',
    flexDirection: 'row',
    marginTop: normalizeMarginTop(15),
  },
  filterIcon: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
    marginBottom: 10,
  },
  contentContainer: {
    width: getDeviceWidth(),
    height: getDeviceHeight() * 0.72,
    justifyContent: 'flex-start',
    alignItems: 'center',
    //backgroundColor: 'yellow',
  },
  categoryContainer: {
    width: getDeviceWidth(),
    height: getDeviceHeight() * 0.22,
    paddingHorizontal: getDeviceWidth() * 0.05,
    //backgroundColor: 'red',
  },
  recipeContainer: {
    width: getDeviceWidth(),
    height: getDeviceHeight() * 0.4,
    paddingHorizontal: getDeviceWidth() * 0.05,
    //backgroundColor: 'red',
    marginTop: normalizeMarginTop(20),
  },
  categoryTitle: {
    fontSize: normalizeFontSize(16),
    fontFamily: Fonts.fontBold,
    color: Colors.text,
    marginBottom: 15,
    marginLeft: 10,
  },
  categoryList: {
    paddingVertical: 10,
  },
  categoryItem: {
    alignItems: 'center',
    width: getDeviceWidth() * 0.22,
    height: getDeviceHeight() * 0.11,
    backgroundColor: Colors.white,
    shadowColor: Colors.border,
    borderColor: Colors.border,
    margin: getDeviceWidth() * 0.02,
    borderWidth: 1,
    elevation: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    marginTop: normalizeMarginTop(15),
    //shadowOpacity: 0.2,
    shadowRadius: 2,
    justifyContent: 'center',
    borderRadius: 10,
  },
  recipesItem: {
    alignItems: 'center',
    width: getDeviceWidth() * 0.45,
    height: getDeviceHeight() * 0.23,
    backgroundColor: Colors.white,
    shadowColor: Colors.border,
    borderColor: Colors.border,
    margin: getDeviceWidth() * 0.02,
    borderWidth: 1,
    elevation: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    marginTop: normalizeMarginTop(35),
    //shadowOpacity: 0.2,
    shadowRadius: 2,
    justifyContent: 'center',
    borderRadius: 10,
  },
  categoryIconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: Colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: -getDeviceHeight() * 0.03,
  },
  recipesIconContainer: {
    width: getDeviceWidth() * 0.3,
    height: getDeviceHeight() * 0.15,
    borderRadius: 100,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: -getDeviceHeight() * 0.06,
    borderWidth: 2,
    borderColor: Colors.border,
  },
  categoryIcon: {
    width: 50,
    height: 50,
    resizeMode: 'cover',
    borderRadius: 25,
  },
  recipesIcon: {
    width: getDeviceWidth() * 0.3,
    height: getDeviceHeight() * 0.15,
    resizeMode: 'cover',
    borderRadius: 100,
  },
  categoryText: {
    fontSize: normalizeFontSize(12),
    fontFamily: Fonts.fontSemiBold,
    color: Colors.text,
    marginTop: normalizeMarginTop(30),
  },
  recipesText: {
    fontSize: normalizeFontSize(13),
    fontFamily: Fonts.fontSemiBold,
    color: Colors.text,
    //marginTop: normalizeMarginTop(30),
  },
  recipesTextSub: {
    fontSize: normalizeFontSize(12),
    fontFamily: Fonts.fontSemiBold,
    color: Colors.border,
    //marginTop: normalizeMarginTop(5),
  },
  recipesCategoryContainer: {
    alignItems: 'center',
    //backgroundColor: Colors.secondary,
    justifyContent: 'center',
    marginTop: normalizeMarginTop(10),
    width: getDeviceWidth() * 0.35,
  },
  recipesTextContainer: {
    alignItems: 'center',
    //backgroundColor: 'green',
    width: getDeviceWidth() * 0.4,
    height: getDeviceHeight() * 0.04,
    justifyContent: 'space-between',
    marginTop: normalizeMarginTop(50),
    flexDirection: 'row',
  },
});
