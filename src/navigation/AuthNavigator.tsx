import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {SplashScreen} from '@screens/auth/SplashScreen';
import {lazyScreen} from './lazy';
import {AuthStackParamList} from './types';

const Stack = createNativeStackNavigator<AuthStackParamList>();

const getOnboarding = lazyScreen(
  () => require('../screens/auth/OnboardingScreen').OnboardingScreen,
);
const getLogin = lazyScreen(
  () => require('../screens/auth/LoginScreen').LoginScreen,
);
const getRegister = lazyScreen(
  () => require('../screens/auth/RegisterScreen').RegisterScreen,
);
const getForgotPassword = lazyScreen(
  () => require('../screens/auth/ForgotPasswordScreen').ForgotPasswordScreen,
);

export const AuthNavigator: React.FC = () => (
  <Stack.Navigator screenOptions={{headerShown: false, animation: 'fade'}}>
    <Stack.Screen name="Splash" component={SplashScreen} />
    <Stack.Screen name="Onboarding" getComponent={getOnboarding} />
    <Stack.Screen name="Login" getComponent={getLogin} />
    <Stack.Screen name="Register" getComponent={getRegister} />
    <Stack.Screen name="ForgotPassword" getComponent={getForgotPassword} />
  </Stack.Navigator>
);
