import { useEffect, useState } from 'react';
import { Redirect } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../src/context/AuthContext';
import { signOutUser } from '../src/lib/auth';
import { decodeTokenPayload } from '../src/lib/jwt';

export default function AccountScreen() {
  const { user, status } = useAuth();
  const [minutes, setMinutes] = useState<number | null>(null);
  const [tokenError, setTokenError] = useState(false);
  const [signOutError, setSignOutError] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setMinutes(null);
    setTokenError(false);
    if (!user) {
      return;
    }

    let active = true;
    user.getIdToken()
      .then((token) => {
        const payload = decodeTokenPayload(token);
        if (active) {
          setMinutes(Math.round((payload.exp * 1000 - Date.now()) / 60000));
        }
      })
      .catch(() => {
        if (active) {
          setTokenError(true);
        }
      });

    return () => {
      active = false;
    };
  }, [user]);

  async function submitSignOut() {
    setBusy(true);
    setSignOutError(false);
    try {
      await signOutUser();
    } catch {
      setSignOutError(true);
    } finally {
      setBusy(false);
    }
  }

  if (status === 'loading') {
    return <View style={styles.container}><Text style={styles.text}>Checking sign-in</Text></View>;
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Signed in as {user.email}</Text>
      {minutes !== null && <Text style={styles.text}>Token expires in {minutes} min</Text>}
      {tokenError && <Text accessibilityRole="alert" style={styles.error}>Could not read token expiry</Text>}
      <Pressable
        accessibilityRole="button"
        disabled={busy}
        onPress={() => void submitSignOut()}
        style={({ pressed }) => [styles.button, (pressed || busy) && styles.dimmed]}
      >
        <Text style={styles.buttonText}>Sign out</Text>
      </Pressable>
      {signOutError && <Text accessibilityRole="alert" style={styles.error}>Could not sign out. Try again</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff', gap: 12 },
  text: { color: '#222', fontSize: 16 },
  button: { minHeight: 44, alignSelf: 'flex-start', justifyContent: 'center', paddingHorizontal: 16, borderRadius: 8, backgroundColor: '#005EC4' },
  dimmed: { opacity: 0.65 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  error: { color: '#a32424', fontSize: 15 },
});
