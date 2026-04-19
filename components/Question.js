import { Text, View, Button } from 'react-native';
import { ButtonGroup } from '@rneui/themed';
import { useState } from 'react';
//The main goal here is to access each question in the question list (0-4) and then render them one at a time. 
//https://www.youtube.com/watch?v=6ghojgApo7A
//https://reactnavigation.org/docs/params/

function Question({route, navigation}){

const [choice, setChoice] = useState(null);
const [multichoice, setMultiChoice] = useState([]); //for the one multi-choice thing, we need to track an array so we do the same but instead of null it's just an array with nothing inside.

const { questions, index, answers } = route.params;
//  in App.js we initialize an empty array called answers[] and in there will go all of our answers when we pass it along to summary. Inside of our question component we're going to add each answer to a different array called newAnswers because react is annoying and doesn't let us just update answer[] lol.
    
    const goNext = () => { //does a lot of stuff lmao

        //we need to know what kind of question we're on because this helps us determine if we are on a special case with multiple answers that get stored in an array

        let questionTypeIndicator;

        if (questions[index].type === 'multiple-answer') {
            questionTypeIndicator = multichoice;
        }
        else{
            questionTypeIndicator = choice;
        }
        
        const newAnswers = [...answers, questionTypeIndicator]; //..answers = everything already there, choice is the new addition that is being chosen presently
       
       if (index + 1 === questions.length){  //Where are we? We need to know when to eventually swap to the summary.
        navigation.navigate('Summary', { questions: questions, answers: newAnswers });
       }
       else {
        navigation.navigate('Question', { questions: questions, index: index + 1, answers: newAnswers})
        } 
       };
    

    return (
        <View>
            <Text>{questions[index].prompt}</Text>
            <ButtonGroup testID="choices" buttons={questions[index].choices} onPress={(i) => { if (questions[index].type === 'multiple-answer') { setMultiChoice([...multichoice, i]); } else { setChoice(i); } }} />
            <Button testID="next-question" title="Next" onPress = {goNext} />
        </View>
    );


};

export default Question;
