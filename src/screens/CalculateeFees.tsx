import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { COLORS } from '../theme';

export default function CalculateFees() {
const [courses, setCourses] = useState('');
const [total, setTotal] = useState<number | null>(null);

const handleCalculate = () => {
const num = parseInt(courses);
let fee = num * 1500;
let discount = 0;

if (num === 2) discount = 0.05;
else if (num === 3) discount = 0.10;
else if (num > 3) discount = 0.15;

const final = fee - fee * discount;
setTotal(final);
};

return (
<View style={styles.container}>
<Text style={styles.header}>Calculate Your Training Fees</Text>
<TextInput
style={styles.input}
placeholder="Enter number of courses"
keyboardType="numeric"
value={courses}
onChangeText={setCourses}
/>
<TouchableOpacity style={styles.button} onPress={handleCalculate}>
<Text style={styles.buttonText}>Calculate</Text>
</TouchableOpacity>
{total !== null && (
<Text style={styles.result}>Total after discount: R{total.toFixed(2)}</Text>
)}
</View>
);
}

const styles = StyleSheet.create({
container: { flex: 1, padding: 20, backgroundColor: COLORS.background },
header: { fontSize: 22, fontWeight: 'bold', color: COLORS.secondary, textAlign: 'center', marginBottom: 15 },
input: { borderColor: COLORS.primary, borderWidth: 1, borderRadius: 8, padding: 10, marginVertical: 10 },
button: { backgroundColor: COLORS.primary, padding: 15, borderRadius: 10, marginVertical: 10 },
buttonText: { color: 'white', textAlign: 'center', fontWeight: 'bold' },
result: { textAlign: 'center', fontSize: 18, marginTop: 15, color: COLORS.text },
});