// screens/HomeScreen.jsx
import React from 'react';
import { StyleSheet, View, Text, Button } from 'react-native';
import { supabase } from '../lib/supabase';

export default function HomeScreen({ session }) {
  return (
    <View style={styles.container}>
      <Text style={styles.welcome}>Welcome to your Dashboard! 👋</Text>
      <Text style={styles.email}>Logged in as: {session?.user?.email}</Text>
      
      <View style={styles.card}>
        <Text style={styles.cardText}>🏃‍♂️ Today's Goal: 10,000 Steps</Text>
      </View>

      <Button title="Log Out" color="#ef4444" onPress={() => supabase.auth.signOut()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  welcome: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  email: { fontSize: 16, color: '#4b5563', marginBottom: 30 },
  card: { padding: 20, backgroundColor: '#f3f4f6', borderRadius: 12, width: '100%', alignItems: 'center', marginBottom: 40 },
  cardText: { fontSize: 18, fontWeight: '600' }
});