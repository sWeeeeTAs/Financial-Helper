import { View, Text, StyleSheet } from "react-native";

const App = () => {
    return (
        <View style={style.container}>  
            <Text style={style.text}>   
                Hello! Welcome to Fin-Helper!
            </Text>
        </View>
    );
};

const style = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#191A1F'
    },
    text: {
        color: 'white',
        fontSize: 24,
        textAlign: 'center',
        fontWeight: 'bold'
    }
});

export default App;