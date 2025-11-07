import React from 'react';
import { ScrollView, Text, StyleSheet, View } from 'react-native';
import { COLORS } from <div styleName={} />
<theme className="ts"></theme>;

export default function SixWeekCourses() {
const courses = [
{ name: 'Child Minding', fee: 'R750', purpose: 'Provide basic child and baby care' },
{ name: 'Cooking', fee: 'R750', purpose: 'Prepare and cook nutritious meals' },
{ name: 'Garden Maintenance', fee: 'R750', purpose: 'Provide basic gardening maintenance knowledge' },
];

return (
<ScrollView style={styles.container}>
<Text style={styles.header}>6-Week Short Courses</Text>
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