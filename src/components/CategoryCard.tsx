import {StyleSheet, Text, TouchableOpacity, View, Image} from 'react-native';
import React from 'react';
import {Category} from '../types/categoryPropType';
import {
  getDeviceHeight,
  getDeviceWidth,
  normalizeFontSize,
  normalizeMarginTop,
} from '../utils/Common';
import {Colors} from '../utils/Colors';
import { Fonts } from '../utils/Fonts';

const CategoryCard = ({category}: {category: Category}) => {
  return (
    <TouchableOpacity
      key={category.idCategory}
      style={styles.categoryItem}
      onPress={() => console.log(category.strCategory)}>
      <View style={styles.categoryIconContainer}>
        <Image
          source={{uri: category.strCategoryThumb}}
          style={styles.categoryIcon}
        />
      </View>
      <Text style={styles.categoryText} numberOfLines={1}>
        {category.strCategory.slice(0, 7)}
      </Text>
    </TouchableOpacity>
  );
};

export default CategoryCard;

const styles = StyleSheet.create({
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
  categoryIcon: {
    width: 50,
    height: 50,
    resizeMode: 'cover',
    borderRadius: 25,
  },
  categoryText: {
      fontSize: normalizeFontSize(12),
      fontFamily: Fonts.fontSemiBold,
      color: Colors.text,
      marginTop: normalizeMarginTop(30),
    },
});
