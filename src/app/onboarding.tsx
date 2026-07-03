import { router } from 'expo-router';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function Onboarding() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Skin AI</Text>

      <Text style={styles.subtitle}>
        Your personal skin analysis companion
      </Text>

      <View style={styles.card}>
        <Text style={styles.point}>✓ Scan your face in seconds</Text>
        <Text style={styles.point}>✓ Detect skin issues</Text>
        <Text style={styles.point}>✓ Get AI recommendations</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/scan")}
      >
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    justifyContent: 'center',
    backgroundColor: '#f8f8ff'
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 15
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 30
  },
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginBottom: 40
  },
  point: {
    fontSize: 18,
    marginBottom: 15
  },
  button: {
    backgroundColor: '#4f46e5',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center'
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold'
  }
});