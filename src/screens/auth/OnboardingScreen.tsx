import React, {useRef, useState} from 'react';
import {
  Dimensions,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  View,
} from 'react-native';
import Animated, {FadeInRight} from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {AppButton, AppText} from '@atoms';
import {ONBOARDING_SLIDES} from '@constants';
import {useAppTheme} from '@hooks';
import {AuthStackParamList} from '@navigation/types';
import {useAppDispatch} from '@store';
import {completeOnboarding} from '@store/slices/authSlice';
import {layout, spacing} from '@theme';

type Props = NativeStackScreenProps<AuthStackParamList, 'Onboarding'>;

const {width} = Dimensions.get('window');

export const OnboardingScreen: React.FC<Props> = ({navigation}) => {
  const {theme} = useAppTheme();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const listRef = useRef<FlatList>(null);
  const [index, setIndex] = useState(0);

  const finish = () => {
    dispatch(completeOnboarding());
    navigation.replace('Login');
  };

  const next = () => {
    if (index < ONBOARDING_SLIDES.length - 1) {
      listRef.current?.scrollToIndex({index: index + 1, animated: true});
      setIndex(index + 1);
      return;
    }
    finish();
  };

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const nextIndex = Math.round(e.nativeEvent.contentOffset.x / width);
    setIndex(nextIndex);
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.custom.primaryContainer,
          paddingTop: insets.top + spacing.lg,
          paddingBottom: insets.bottom + spacing.lg,
        },
      ]}>
      <View style={styles.skipRow}>
        <AppButton
          label="Skip"
          mode="text"
          fullWidth={false}
          onPress={finish}
          compact
        />
      </View>

      <FlatList
        ref={listRef}
        data={ONBOARDING_SLIDES}
        keyExtractor={item => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        initialNumToRender={1}
        windowSize={3}
        getItemLayout={(_, itemIndex) => ({
          length: width,
          offset: width * itemIndex,
          index: itemIndex,
        })}
        renderItem={({item}) => (
          <Animated.View entering={FadeInRight} style={styles.slide}>
            <View
              style={[
                styles.iconWrap,
                {backgroundColor: theme.custom.surface},
              ]}>
              <Icon name={item.icon} size={56} color={theme.custom.primary} />
            </View>
            <AppText variant="displayMedium" align="center">
              {item.title}
            </AppText>
            <AppText
              variant="body"
              color={theme.custom.muted}
              align="center"
              style={styles.description}>
              {item.description}
            </AppText>
          </Animated.View>
        )}
      />

      <View style={styles.dots}>
        {ONBOARDING_SLIDES.map((slide, i) => (
          <View
            key={slide.id}
            style={[
              styles.dot,
              i === index ? styles.dotActive : styles.dotInactive,
              {
                backgroundColor:
                  i === index ? theme.custom.primary : theme.custom.border,
              },
            ]}
          />
        ))}
      </View>

      <View style={[styles.footer, {backgroundColor: theme.custom.surface}, styles.footerCard]}>
        <AppButton
          label={index === ONBOARDING_SLIDES.length - 1 ? 'Get started' : 'Next'}
          onPress={next}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  skipRow: {
    alignItems: 'flex-end',
    paddingHorizontal: layout.screenPadding,
  },
  slide: {
    width,
    paddingHorizontal: spacing.xxxl,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },
  iconWrap: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  description: {
    maxWidth: 320,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: spacing.xl,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  dotActive: {
    width: 24,
  },
  dotInactive: {
    width: 8,
  },
  footer: {
    paddingHorizontal: layout.screenPadding,
  },
  footerCard: {
    marginHorizontal: layout.screenPadding,
    borderRadius: 28,
    padding: spacing.lg,
  },
});
