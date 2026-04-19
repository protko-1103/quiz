import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import listQuestions from './constants/questionlist';
import Question from './components/Question';
import Summary from './components/Summary';

const Stack = createStackNavigator();
function App() { //This is how we know where to start: initialParams={{questions: listQuestions, index: 0, answers: []}} We also have to track the answers so that the summary knows what to display.
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Question">
        <Stack.Screen name="Question" component={Question} initialParams={{questions: listQuestions, index: 0, answers: []}} /> 
        <Stack.Screen name="Summary" component={Summary} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export { Question, Summary };
export default App;
