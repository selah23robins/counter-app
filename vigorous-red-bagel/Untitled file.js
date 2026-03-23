// This component displays the counter and handles user interactions

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function App() {
  
  // useState stores the current counter value
  const [count, setCount] = useState(0);

  // This function adds 1 to the counter
  const increment = () => {
    setCount(count + 1);
  };

  // This function subtracts 1 but prevents going below 0
  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  // This function resets the counter to 0
  const reset = () => {
    setCount(0);
  };

  return (
    <View style={styles.container}>
      
      {/* Title */}
      <Text style={styles.title}>Counter App</Text>

      {/* Display counter value */}
      <Text style={styles.counter}>{count}</Text>

      {/* Milestone message */}
      {count === 10 && (
        <Text style={styles.message}>🎉 You reached 10!</Text>
      )}

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        
        <TouchableOpacity style={styles.button} onPress={increment}>
          <Text style={styles.buttonText}>+1</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={decrement}>
          <Text style={styles.buttonText}>-1</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.resetButton} onPress={reset}>
          <Text style={styles.buttonText}>Reset</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

// Styling using StyleSheet
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  counter: {
    fontSize: 48,
    marginBottom: 20,
  },
  message: {
    fontSize: 18,
    color: 'green',
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  button: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
  },
  resetButton: {
    backgroundColor: '#f44336',
    padding: 15,
    borderRadius: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
  },
});