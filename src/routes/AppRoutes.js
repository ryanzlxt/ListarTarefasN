
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import TodoScreem from '../screens/TodoScreen';

const Stack = createStackNavigator();

export default function AppRoutes() {
    return (
    <Stack.Navigator>
        <Stack.Screen name='Login' component ={LoginScreen} options={{headerShown:false}}/> 
        <Stack.Screen name='Register' component ={RegisterScreen} options={{title:'Pagina Inicial'}}/>
        <Stack.Screen name='Todo' component ={TodoScreem} options={{title:'Pagina Inicial'}}/>
    </Stack.Navigator>
    
    )
}
