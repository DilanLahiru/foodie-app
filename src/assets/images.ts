import { Image } from "react-native";

export const images = {
    logo: Image.resolveAssetSource(require("./logo.png")),
    splash: Image.resolveAssetSource(require("./splash.jpg")),
    user: Image.resolveAssetSource(require("./user.png")),
    filter: Image.resolveAssetSource(require("./filter.png")),
};