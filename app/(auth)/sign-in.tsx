import {View, Text} from 'react-native'
import {Link} from "expo-router";

const SignInView = () => {
    return (
        <View>
            <Text>Sign In</Text>
            <Link href="/(auth)/sign-up">Create Account</Link>
        </View>
    )
}
export default SignInView