// screens/AuthScreen.jsx
import React, { useState } from 'react';
import { Alert, StyleSheet, View, TextInput, Button, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { supabase } from '../lib/supabase';

export default function AuthScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  async function handleAuth() {
    setLoading(true);
    if (isSignUp) {
      const { data: { session }, error } = await supabase.auth.signUp({ email, password });
      if (error) Alert.alert('Sign Up Error', error.message);
      else if (!session) Alert.alert('Success!', 'Account created! Please check your email.');
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) Alert.alert('Sign In Error', error.message);
    }
    setLoading(false);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🏋️‍♂️ FitTrack</Text>
      <Text style={styles.subHeader}>{isSignUp ? 'Create an Account' : 'Welcome Back'}</Text>

      <TextInput
        onChangeText={setEmail}
        value={email}
        placeholder="email@address.com"
        autoCapitalize="none"
        style={styles.input}
      />
      <TextInput
        onChangeText={setPassword}
        value={password}
        secureTextEntry
        placeholder="Password"
        autoCapitalize="none"
        style={styles.input}
      />

      <View style={styles.mt20}>
        {loading ? <ActivityIndicator size="large" /> : <Button title={isSignUp ? "Sign Up" : "Sign In"} onPress={handleAuth} />}
      </View>

      <TouchableOpacity onPress={() => setIsSignUp(!isSignUp)} style={styles.mt20}>
        <Text style={styles.toggleText}>
          {isSignUp ? "Already have an account? Sign In" : "Don't have an account? Sign Up"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, flex: 1, justifyContent: 'center' },
  header: { fontSize: 32, fontWeight: 'bold', textAlign: 'center' },
  subHeader: { fontSize: 18, textAlign: 'center', color: '#6b7280', marginBottom: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 12, borderRadius: 8, marginVertical: 10, fontSize: 16 },
  mt20: { marginTop: 20 },
  toggleText: { color: '#0066cc', textAlign: 'center', fontWeight: '600' }
});