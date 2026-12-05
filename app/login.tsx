import { useRef, useState } from 'react';
import { FirebaseError } from 'firebase/app';
import { router } from 'expo-router';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  type TextInputInstance,
} from 'react-native';
import { authErrorMessage, signIn, signUp } from '../src/lib/auth';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const passwordInput = useRef<TextInputInstance>(null);

  async function submit(action: typeof signIn) {
    if (busy) {
      return;
    }

    setError('');
    setBusy(true);
    try {
      await action(email, password);
      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace('/account');
      }
    } catch (error) {
      setError(authErrorMessage(error instanceof FirebaseError ? error.code : ''));
    } finally {
      setBusy(false);
    }
  }

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        <TextInput
          accessibilityLabel="Email"
          autoCapitalize="none"
          autoComplete="email"
          autoCorrect={false}
          keyboardType="email-address"
          onChangeText={setEmail}
          onSubmitEditing={() => passwordInput.current?.focus()}
          placeholder="Email"
          returnKeyType="next"
          style={styles.input}
          value={email}
        />
        <TextInput
          ref={passwordInput}
          accessibilityLabel="Password"
          autoCapitalize="none"
          autoComplete="current-password"
          autoCorrect={false}
          onChangeText={setPassword}
          onSubmitEditing={() => void submit(signIn)}
          placeholder="Password"
          returnKeyType="go"
          secureTextEntry
          style={styles.input}
          value={password}
        />
        {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
        <Pressable
          accessibilityRole="button"
          disabled={busy}
          onPress={() => void submit(signIn)}
          style={({ pressed }) => [styles.button, (pressed || busy) && styles.dimmed]}
        >
          <Text style={styles.buttonText}>Sign in</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          disabled={busy}
          onPress={() => void submit(signUp)}
          style={({ pressed }) => [styles.button, styles.secondary, (pressed || busy) && styles.dimmed]}
        >
          <Text style={[styles.buttonText, styles.secondaryText]}>Create account</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  form: { padding: 16, gap: 12, width: '100%', maxWidth: 440, alignSelf: 'center' },
  input: { minHeight: 44, paddingHorizontal: 12, borderWidth: 1, borderColor: '#bbb', borderRadius: 8, fontSize: 16 },
  error: { color: '#a32424', fontSize: 15 },
  button: { minHeight: 44, justifyContent: 'center', alignItems: 'center', borderRadius: 8, backgroundColor: '#005EC4' },
  secondary: { backgroundColor: '#e6f0ff' },
  dimmed: { opacity: 0.65 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  secondaryText: { color: '#00468f' },
});
