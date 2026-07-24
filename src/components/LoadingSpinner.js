import { View, ActivityIndicator } from 'react-native';
import Colors from '../constants/colors';

export default function LoadingSpinner() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <ActivityIndicator
        size="large"
        color={Colors.primary}
      />
    </View>
  );
}