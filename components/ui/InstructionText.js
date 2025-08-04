import {Text, StyleSheet} from 'react-native';

import Colors from '../../constant/colors';

const InstructionText = (props) => {
  return (
    <Text style={[styles.instructionText, styles]}>{props.children}</Text>
  );
};

export default InstructionText;

const styles = StyleSheet.create({
  instructionText: {
    fontFamily: 'open-sans',
    color: Colors.accent500,
    fontSize: 20,
  },
});