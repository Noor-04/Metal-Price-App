import { FlatList, StyleSheet, View } from 'react-native';
import MetalTile from '../../components/MetalTile';
import { METALS } from '../constants/metals';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={METALS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MetalTile metal={item} navigation={navigation} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#F4F6FA', flex: 1 },
});
