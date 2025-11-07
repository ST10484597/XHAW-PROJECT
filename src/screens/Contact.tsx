import React from 'react';
import { View, Text, StyleSheet, Linking } from 'react-native';
import { COLORS } from '../theme';

export default function Contact() {
return (
<View style={styles.container}>
<Text style={styles.header}>Contact Us</Text>
<Text style={styles.text}>📍 Johannesburg, South Africa</Text>
<Text style={styles.text}>📞 +27 82 555 1234</Text>
<Text style={styles.text}>📧 empoweringthenation@gmail.com</Text>

<Text
style={styles.link}
onPress={() => Linking.openURL('https://www.google.com')}
>
Visit our website
</Text>
</View>
);
}

const styles = StyleSheet.create({
container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background, padding: 20 },
header: { fontSize: 24, fontWeight: 'bold', color: COLORS.secondary, marginBottom: 15 },
text: { fontSize: 16, color: COLORS.text, marginBottom: 8 },
link: { color: COLORS.primary, fontWeight: 'bold', textDecorationLine: 'underline', marginTop: 10 },
});