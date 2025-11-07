import React from 'react';
import { ScrollView, Text, StyleSheet, View } from 'react-native';
import { COLORS } from '../theme';

export default function SixMonthCourses() {
const courses = [
{ name: 'First Aid', fee: 'R1500', purpose: 'Provide first aid awareness and basic life support' },
{ name: 'Sewing', fee: 'R1500', purpose: 'Provide alterations and garment tailoring skills' },
{ name: 'Landscaping', fee: 'R1500', purpose: 'Provide landscaping services for gardens' },
{ name: 'Life Skills', fee: 'R1500', purpose: 'Provide basic literacy and life navigation skills' },
];

return (
<ScrollView style={styles.container}>
<Text style={styles.header}>6-Month Courses</Text>
{courses.map((c, i) => (
<View key={i} style={styles.card}>
<Text style={styles.courseTitle}>{c.name}</Text>
<Text style={styles.text}>Fee: {c.fee}</Text>
<Text style={styles.text}>Purpose: {c.purpose}</Text>
</View>
))}
</ScrollView>
);
}

const styles = StyleSheet.create({
container: { backgroundColor: COLORS.background, padding: 15 },
header: { color: COLORS.secondary, fontSize: 22, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
card: { backgroundColor: COLORS.accent, padding: 15, borderRadius: 10, marginVertical: 8 },
courseTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.secondary },
text: { color: COLORS.text },
});