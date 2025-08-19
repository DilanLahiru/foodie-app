import {StyleSheet, Text, TextInput, View} from 'react-native';
import React from 'react';
import {CustomTextInputProps} from '../types/customInputProps';
import { Colors } from '../utils/Colors';
import { normalizeFontSize } from '../utils/Common';

const CustomInput = ({
  placeholderText,
  onChangeText,
  value,
  keyboardType,
  width,
  height,
  borderColor,
  borderRadius,
}: CustomTextInputProps) => {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder={placeholderText}
        onChangeText={onChangeText}
        value={value}
        keyboardType={keyboardType}
        style={{
          width: width,
          height: height,
          borderColor: borderColor,
          borderRadius: borderRadius,
          borderWidth: 1.5,
          justifyContent: 'center',
          alignItems: 'center',
          padding: 15,
          color: Colors.text,
          backgroundColor: Colors.white,
          //elevation: 5,
          fontSize: normalizeFontSize(14),
        }}
      />
    </View>
  );
};

export default CustomInput;

const styles = StyleSheet.create({
  container: {
    //width: '90%',
    height: 100,
    //backgroundColor: 'yellow',
    justifyContent: 'center',
    alignItems: 'flex-start',
    padding: 10,
    marginTop: 10,
    marginBottom: 20,
  },
});
