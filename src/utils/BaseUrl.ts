import axios from "axios";

export const baseURL = axios.create({
  baseURL: "https://www.themealdb.com/api/json/v1/1/",
});

export const API_PATH = {
    MEALS: {
        LIST: (text: string) => `search.php?s=${text}`,
        MEAL_DETAILS: (id: string) => `lookup.php?i=${id}`
    },
    CATEGORIES: {
        LIST: "categories.php"
    },
    AREA: "https://www.themealdb.com/api/json/v1/1/lookup.php?i=",
};