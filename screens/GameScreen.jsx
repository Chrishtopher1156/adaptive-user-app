import { useEffect, useState } from "react";
import { View, Alert, FlatList, StyleSheet, useWindowDimensions } from "react-native";
import { FontAwesome6 } from '@expo/vector-icons';

import NumberContainer from '../components/game/NumberContainer';
import Card from '../components/ui/Card';
import InstructionText from "../components/ui/InstructionText";
import Title from "../components/ui/Title";
import GuessLogItem from '../components/game/GuessLogItem';
import PrimaryButton from "../components/ui/PrimaryButton";

// this generates a random number
const generateRandomBetween = (min, max, exclude) => {
  const rndNum = Math.floor(Math.random() *  (max - min)) +  min;
  
  if (rndNum === exclude) {
    return generateRandomBetween(min, max, exclude);
  } else {
    return rndNum;
  }
}

let minBoundary = 1;
let maxBoundary = 100;


const GameScreen = (props) => {
  const initialGuess = generateRandomBetween(1, 100, props.userNumber);
  const [currentGuess, setCurrentGuess] = useState(initialGuess);
  const [guessRounds, setGuessRounds] = useState([initialGuess]);

  const {width, height} = useWindowDimensions();

  useEffect(() => {
    if (currentGuess === props.userNumber) {
      props.onGameOver(guessRounds.length);
    }
  },[currentGuess, props.userNumber, props.onGameOver]);

  useEffect(() => {
    minBoundary = 1;
    maxBoundary = 100;
  },[]);


  // function to pay the game
  function nextGuessHandler(direction) {
    if (
      (direction === 'lower' && currentGuess < props.userNumber) || 
      (direction === 'greater' && currentGuess > props.userNumber)
    ) {
      Alert.alert(
        "Don't lie!",
        "You konw that this is wrong ...",
        [{ text: 'Sorry', style: 'cancel' }]
      );
      return;
    }

    if (direction === 'lower') {
      maxBoundary = currentGuess;
    } else {    
      minBoundary = currentGuess + 1;
    }

    const newRndNumber = generateRandomBetween(
      minBoundary,
      maxBoundary,
      currentGuess
    );

    setCurrentGuess(newRndNumber);
    setGuessRounds((prevGuessRounds) => [newRndNumber, ...prevGuessRounds]);
  } 

  const guessRoundsListLength = guessRounds.length;

  let content = <>
    <NumberContainer>{currentGuess}</NumberContainer>
      <Card>
        <InstructionText style={styles.instructionText}>Higher or Lower?</InstructionText>
        <View style={styles.buttonsContainer}>
          <View style={styles.buttonContainer}>
            <PrimaryButton onPress={nextGuessHandler.bind(this, 'lower')}>
              <FontAwesome6 name='minus' size={24} color='white' />
            </PrimaryButton>
          </View>
          <View style={styles.buttonContainer}>
            <PrimaryButton onPress={nextGuessHandler.bind(this, 'greater')}>
              <FontAwesome6 name='add' size={24} color='white' />
            </PrimaryButton>
          </View>
        </View>
      </Card>
  </>

  if (width > 500 ) {
    content = (
      <>
        <InstructionText style={styles.instructionText}>Higher or Lower?</InstructionText>
        <View style={styles.buttonsContainerWide}>
          <View style={styles.buttonContainer}>
            <PrimaryButton onPress={nextGuessHandler.bind(this, 'lower')}>
              <FontAwesome6 name='minus' size={24} color='white' />
            </PrimaryButton>
          </View>
          <NumberContainer>{currentGuess}</NumberContainer>
          <View style={styles.buttonContainer}>
            <PrimaryButton onPress={nextGuessHandler.bind(this, 'greater')}>
              <FontAwesome6 name='add' size={24} color='white' />
            </PrimaryButton>
          </View>
        </View>
      </>
    );
  }

  return (
    <View style={styles.screen}>
      <Title>Oppenent's Guess</Title>
      {content}
      <View style={styles.listContainer}>
        <FlatList 
          data={guessRounds}
          renderItem={(itemData) => (
            <GuessLogItem 
              roundNumber={guessRoundsListLength - itemData.index}
              guess={itemData.item}
            />
          )}
          keyExtractor={(item) => item}
        />
      </View>
    </View>
  );
};

export default GameScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 24,
    marginVertical: 20,
    alignItems: 'center',
  },
  instructionText: {
    marginBottom: 12,
  },
  buttonsContainer: {
    flexDirection: 'row',
  },
  buttonsContainerWide: {
    flexDirection: 'row',
    alignItems: 'center',
  },  
  buttonContainer: {
    flex: 1,
  },
  listContainer: {
    flex: 1,
    padding: 1,
  }
})