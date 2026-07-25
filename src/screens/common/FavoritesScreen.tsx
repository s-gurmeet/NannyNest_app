import React, {useMemo} from 'react';
import {StyleSheet, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {NannyList} from '@organisms';
import {ScreenTemplate} from '@templates';
import {useAppSelector} from '@store';
import {useNannies} from '@hooks/queries';
import {RootStackParamList} from '@navigation/types';
import {Nanny} from '@models';

export const FavoritesScreen: React.FC = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const favoriteIds = useAppSelector(state => state.favorites.ids);
  const nanniesQuery = useNannies();

  const favorites = useMemo(
    () =>
      (nanniesQuery.data?.data ?? []).filter((nanny: Nanny) =>
        favoriteIds.includes(nanny.id),
      ),
    [favoriteIds, nanniesQuery.data?.data],
  );

  return (
    <ScreenTemplate
      title="Favorites"
      onBack={() => navigation.goBack()}
      scroll={false}
      padded={false}>
      <View style={styles.flex}>
        <NannyList
          data={favorites}
          isLoading={nanniesQuery.isLoading}
          onPressNanny={nanny =>
            navigation.navigate('NannyDetail', {nannyId: nanny.id})
          }
          emptyTitle="No favorites yet"
          emptyDescription="Tap the heart on a nanny card to save them here."
        />
      </View>
    </ScreenTemplate>
  );
};

const styles = StyleSheet.create({
  flex: {flex: 1},
});
