import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { ButtonProps } from '../types/buttonPropTypes'
import { Colors } from '../utils/Colors'
import { normalizeFontSize } from '../utils/Common'
import { Fonts } from '../utils/Fonts'

const Button = ({
    width,
    height,
    backgroundColor,
    borderRadius,
    text,
    onPress,
    marginTop
}: ButtonProps) => {
  return (
    <View style={[styles.buttonContainer, { width, height, backgroundColor, borderRadius, marginTop }]}>
      <Text style={styles.buttonText} onPress={onPress}>{text}</Text>
    </View>
  )
}

export default Button

const styles = StyleSheet.create({
    buttonContainer: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        color: Colors.white,
        fontSize: normalizeFontSize(16),
        fontFamily: Fonts.fontSemiBold,
        textAlign: 'center',
        lineHeight: normalizeFontSize(15) + 5,
    },
})