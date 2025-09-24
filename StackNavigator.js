import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'

const StackNavigator = () => {
        const Tab = createBottomTabNavigator()
        const Stack = createNativeStackNavigator();

        function bottomtabs() {
            return (
                <Tab.Navigator>
                    <Tab.Screen name="Home" component={Home} />
                    <Tab.Screen name="Settings" component={Settings} />
                </Tab.Navigator>
            )
        }   
    return (
    <View>
        <Text>StackNavigator</Text>
    </View>
  )
}

export default StackNavigator

const styles = StyleSheet.create({})