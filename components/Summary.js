import { Text, View} from 'react-native';
//https://www.w3schools.com/js/js_json_stringify.asp
//https://www.w3schools.com/jsref/jsref_isarray.asp
//https://www.w3schools.com/jsref/jsref_includes_array.asp
//using a lot of nested loop (map in this case bc react) to check which question and then which choice we're on

function Summary({route}){

    let score = 0;

    const { questions, answers } = route.params;

    questions.map((question, i) => {
         //compare arrays, if they match add one
        if (question.type === 'multiple-answer'){//can't do this in js so i had to find a workaround
            if(JSON.stringify(answers[i]) === JSON.stringify(question.correct)){
                 score += 1;
            }
        }
        else{
            //compare answers individually, if they match add one
           if(answers[i] === question.correct){
                 score += 1;
            }
        }
    });

    const handleStyling = (question, i, j) => { //i is the question we're on, j is the choice in each question
        const chosenAnswer = answers[i];
        const correctAnswer = question.correct;

        if (j === correctAnswer && j === chosenAnswer) { //is what we chose (j) the same as the correct answer? (single answer case)
            return { fontWeight: 'bold' };
        }
        else if (Array.isArray(chosenAnswer) && chosenAnswer.includes(j) && correctAnswer.includes(j)) { //do we have an array with correct answers that the user picked?
            return { fontWeight: 'bold' };
        }
        else if (Array.isArray(chosenAnswer) && chosenAnswer.includes(j) && !correctAnswer.includes(j)) { //what if it's an array with stuff we chose, but we chose wrong?
            return { textDecorationLine: 'line-through' };
        }
        else if (j === chosenAnswer && j !== correctAnswer) { //what happens when we're wrong (single answer case)
            return { textDecorationLine: 'line-through' };
        }
        else {
            return null; //leave other stuff alone by returning nothing in other cases
        }
    };
    
    return ( //display score, display all the questions, and depending on what was chosen, render the appropriate style w/our function from before
       <View>
            <Text testID="total">Your total score is {score} out of 5</Text>
            {questions.map((question, i) => (
                <View>
                    <Text>{question.prompt}</Text>
                    {question.choices.map((choice, j) => (
                        <Text style={handleStyling(question, i, j)}>{choice}</Text>
                    ))}
                </View>
            ))}
        </View>

    );


};

export default Summary;