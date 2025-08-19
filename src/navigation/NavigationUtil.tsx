import { createNavigationContainerRef, CommonActions } from "@react-navigation/native";

export const navigationRef = createNavigationContainerRef();

// This function used to navigate to a screen in the navigation stack with a given route name and params 
export async function navigate(routerName: string, params?: any) {
    navigationRef.dispatch(CommonActions.navigate(routerName, params));
}

// This function used to go back to the previous screen in the navigation stack
export async function navigationBack() {
    navigationRef.dispatch(CommonActions.goBack());
}