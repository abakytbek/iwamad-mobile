import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Redirect } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';
import { signOutUser } from '../src/lib/auth';
import { decodeTokenPayload } from '../src/lib/jwt';

export default function AccountScreen() {
  const { user, status } = useAuth();
  const [minutes, setMinutes] = useState<number | null>(null);
  const [tokenError, setTokenError] = useState('');

  useEffect(() => {
    setMinutes(null);
    setTokenError('');

    if (!user) {
      return;
    }

    user.getIdToken()
      .then((token) => {
        const payload = decodeTokenPayload(token);
        const remaining = Math.round(
          (payload.exp * 1000 - Date.now()) / 60000,
        );

        console.log('Token minutes:', remaining);
        setMinutes(remaining);
      })
      .catch((error) => {
        console.error('Token read failed:', error);
        setTokenError(String(error));
      });
  }, [user]);

  if (status === 'loading') {
    return (
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <Text>Checking sign-in</Text>
      </SafeAreaView>
    );
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <Text>Signed in as {user.email}</Text>

      <Text>
        {minutes !== null
          ? `Token expires in ${minutes} min`
          : 'Reading token...'}
      </Text>

      {tokenError !== '' && (
        <Text style={styles.error}>{tokenError}</Text>
      )}

      <Pressable
        style={styles.button}
        onPress={() => signOutUser()}
      >
        <Text style={styles.buttonText}>Sign out</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    gap: 16,
  },
  error: {
    color: 'red',
  },
  button: {
    minHeight: 44,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    padding: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});