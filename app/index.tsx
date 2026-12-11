import { StyleSheet, Text, View, Pressable } from 'react-native';
import { useState } from 'react';
import { Link, router } from 'expo-router';

const broken: number = 'text';

export default function HomeScreen() {
  const [likes, setLikes] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Hello, World!</Text>
      <Text style={styles.text}>Ramazan Abdyashim</Text>
      <Text style={styles.text}>Likes: {likes}</Text>

      <Pressable onPress={() => setLikes(likes + 1)} style={styles.button}>
        <Text style={styles.buttonText}>Like</Text>
      </Pressable>

      <View style={styles.links}>
        <Link href="/events" asChild>
          <Pressable style={styles.button}>
            <Text style={styles.buttonText}>Events</Text>
          </Pressable>
        </Link>
        <Pressable accessibilityRole="button" onPress={() => router.push('/account')} style={styles.button}>
          <Text style={styles.buttonText}>Account</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 32,
  },
  links: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    minHeight: 44,
    marginTop: 20,
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    justifyContent: 'center',
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 20,
  }
});
