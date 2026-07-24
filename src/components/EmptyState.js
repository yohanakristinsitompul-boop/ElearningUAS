import { View, Text } from 'react-native';

export default function EmptyState({ message }) {
  return (
    <View
      style={{
        marginTop: 40,
        alignItems: 'center',
      }}
    >
      <Text>{message}</Text>
    </View>
  );
}