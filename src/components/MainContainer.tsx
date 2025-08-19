import {StyleSheet, View} from 'react-native';
import React from 'react';
import { Colors } from '../utils/Colors';

const MainContainer = ({children}: {children: React.ReactNode}) => {
  return <View style={styles.container}>{children}</View>;
};

export default MainContainer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background
  },
});
