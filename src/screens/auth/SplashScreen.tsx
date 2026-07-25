import React, {useEffect} from 'react';
import {StyleSheet, View} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppText} from '@atoms';
import {useAuth} from '@hooks';
import {AuthStackParamList} from '@navigation/types';
import {useAppTheme} from '@hooks';
import {APP_NAME} from '@constants';
import {spacing} from '@theme';

type Props = NativeStackScreenProps<AuthStackParamList, 'Splash'>;

export const SplashScreen: React.FC<Props> = ({navigation}) => {
  const {theme} = useAppTheme();
  const {isHydrated, isAuthenticated, onboardingComplete} = useAuth();
  const scale = useSharedValue(0.9);
  const opacity = useSharedValue(0.6);

  useEffect(() => {
    scale.value = withRepeat(
      withTiming(1.05, {duration: 900, easing: Easing.inOut(Easing.ease)}),
      -1,
      true,
    );
    opacity.value = withRepeat(
      withTiming(1, {duration: 900, easing: Easing.inOut(Easing.ease)}),
      -1,
      true,
    );
  }, [opacity, scale]);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }
    const timer = setTimeout(() => {
      if (!onboardingComplete) {
        navigation.replace('Onboarding');
      } else if (isAuthenticated) {
        // Root navigator reacts to auth state
      } else {
        navigation.replace('Login');
      }
    }, 1200);
    return () => clearTimeout(timer);
  }, [isAuthenticated, isHydrated, navigation, onboardingComplete]);

  const logoStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.value}],
    opacity: opacity.value,
  }));

  return (
    <View style={[styles.container, {backgroundColor: theme.custom.primary}]}>
      <Animated.View style={[styles.logo, logoStyle]}>
        <AppText variant="displayLarge" color="#FFFFFF" align="center">
          {APP_NAME}
        </AppText>
        <AppText
          variant="body"
          color="rgba(255,255,255,0.85)"
          align="center"
          style={styles.tagline}>
          Care that feels like home
        </AppText>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxxl,
  },
  logo: {
    alignItems: 'center',
  },
  tagline: {
    marginTop: spacing.sm,
  },
});
