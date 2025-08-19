import { Dimensions, PixelRatio } from "react-native";

export const getDeviceWidth = () => {
  const { width } = Dimensions.get("window");
  return width;
};

export const getDeviceHeight = () => {
  const { height } = Dimensions.get("window");
  return height;
};

export const normalizeFontSize = (size: number) => {
  const scale = getDeviceWidth() / 320; // Assume 320 is the base width
  const newSize = size * scale;
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

export const normalizeMarginTop = (size: number) => {
  const scale = getDeviceHeight() / 640; // Assume 640 is the base height
  const newSize = size * scale;
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};
