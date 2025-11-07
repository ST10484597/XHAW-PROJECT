import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import { COLORS } from '../theme';

export default function HomeScreen({ navigation }: any) {
return (
<ScrollView style={styles.container}>
<Image source={require('../../assets/logo.png')} style={styles.logo} />
<Text style={styles.title}>Empowering the Nation</Text>
<Text style={styles.subtitle}>
Empowering domestic workers and gardeners through quality skills training.
</Text>

<TouchableOpacity style={styles.button} onPress={() => navigation.navigate('SixMonthCourses')}>
<Text style={styles.buttonText}>6-Month Courses</Text>
</TouchableOpacity>

<TouchableOpacity style={styles.button} onPress={() => navigation.navigate('SixWeekCourses')}>
<Text style={styles.buttonText}>6-Week Courses</Text>
</TouchableOpacity>

<TouchableOpacity style={styles.button} onPress={() => navigation.navigate('CalculateFees')}>
<Text style={styles.buttonText}>Calculate Fees</Text>
</TouchableOpacity>

<TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Contact')}>
<Text style={styles.buttonText}>Contact Us</Text>
</TouchableOpacity>
</ScrollView>
);
}

const styles = StyleSheet.create({
container: { flex: 1, backgroundColor: COLORS.background, padding: 20 },
logo: { width: 120, height: 120, alignSelf: 'center', marginBottom: 15 },
title: { fontSize: 26, fontWeight: 'bold', color: COLORS.secondary, textAlign: 'center' },
subtitle: { fontSize: 16, textAlign: 'center', color: COLORS.text, marginVertical: 15 },
button: {
backgroundColor: COLORS.primary,
padding: 15,
marginVertical: 8,
borderRadius: 10,
},
buttonText: { color: 'white', fontSize: 16, textAlign: 'center', fontWeight: 'bold' },
});