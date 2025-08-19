import {Image, ImageBackground, StyleSheet, Text, View} from 'react-native';
import React, {useEffect} from 'react';
import LinearGradient from 'react-native-linear-gradient';

// components
import MainContainer from '../components/MainContainer';
import Button from '../components/Button';

// assets
import {images} from '../assets/images';

//utils
import {Colors} from '../utils/Colors';
import { getDeviceHeight, getDeviceWidth, normalizeFontSize, normalizeMarginTop } from '../utils/Common';
import { Fonts } from '../utils/Fonts';

// navigation
import { navigate } from '../navigation/NavigationUtil';

const LoadingScreen = () => {

useEffect(() => {
  setTimeout(() => {
    navigate('Home');
  }, 2000)
}, [])

  return (
    <MainContainer>
      <ImageBackground
        source={images.splash}
        resizeMode="cover"
        style={styles.backgroundImage}>
        <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}
          colors={['rgba(0,0,0,0.5)', 'rgba(0,0,0,0.95)']}
          style={styles.gradientContainer}>
          <View
            style={styles.logoContainer}>
            <Image source={images.logo} style={{width: 100, height: 100}} />
            <Text style={styles.subText}>100K+ Premium Recipe</Text>
          </View>
          <View
            style={styles.mainContainer}>
            <Text style={styles.mainText}>{`Get\nCooking`}</Text>
            <Text style={styles.subText}>Simple way to find Tasty Recipe</Text>
            <Button
              width={getDeviceWidth() * 0.8}
              height={getDeviceHeight() * 0.07}
              backgroundColor={Colors.primary}
              borderRadius={15}
              text="Start Cooking"
              onPress={() => console.log('Button Pressed')}
              marginTop={normalizeMarginTop(45)}
            />
          </View>
        </LinearGradient>
      </ImageBackground>
    </MainContainer>
  );
};

export default LoadingScreen;

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    width: '100%',
    height: '40%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainContainer: {
    width: getDeviceWidth(),
    height: getDeviceHeight() * 0.6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gradientContainer: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainText: {
    color: Colors.white,
    fontSize: normalizeFontSize(45),
    fontFamily: Fonts.fontBold,
    textAlign: 'center',
  },
  subText: {
    color: Colors.white,
    fontSize: normalizeFontSize(16),
    textAlign: 'center',
    marginTop: 20,
    fontFamily: Fonts.fontMedium,
  },
});
