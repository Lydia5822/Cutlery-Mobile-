import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

export default function SignUpScreen() {
    const router = useRouter();
    const params = useLocalSearchParams();
    const redirect = Array.isArray(params.redirect) ? params.redirect[0] : params.redirect; // Ensure it's always a string or undefined

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSignUp = () => {
        if (!email.trim() || !password.trim()) {
            alert('Please enter both email and password.');
            return;
        }
        alert('Account Created Successfully! 🎉');

        // Ensure redirect is a string and sanitize it
        let targetRoute: string = '/products';
        if (typeof redirect === 'string' && redirect.trim() !== '') {
            targetRoute = decodeURIComponent(redirect);
        }

        // Validate allowed routes (prevents unwanted redirections)
        const allowedRoutes = ['/products', '/productDetails', '/cart', '/checkout'];
        if (!allowedRoutes.includes(targetRoute)) {
            targetRoute = '/products';
        }

        // ✅ Fix: Ensure correct type for router.replace()
        router.replace(targetRoute as any);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Sign Up</Text>

            <TextInput
                style={styles.input}
                placeholder="Email"
                keyboardType="email-address"
                autoCapitalize="none"
                onChangeText={setEmail}
                value={email}
            />
            <TextInput
                style={styles.input}
                placeholder="Password"
                secureTextEntry
                onChangeText={setPassword}
                value={password}
            />

            <Button title="Sign Up" onPress={handleSignUp} />

            <Text
                style={styles.link}
                onPress={() => router.push(`/login?redirect=${encodeURIComponent(redirect ?? '/products')}`)}>
                Already have an account? Log In
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#007BFF',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 20,
    },
    input: {
        width: 250,
        padding: 10,
        marginBottom: 10,
        borderRadius: 5,
        backgroundColor: '#FFF',
    },
    link: {
        marginTop: 15,
        color: '#FFF',
        textDecorationLine: 'underline',
    },
});
