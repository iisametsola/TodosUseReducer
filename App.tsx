import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { FlatList, StyleSheet, TextInput, View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Row from './components/Row';
import useTodos from './hooks/useTodos';
import { Task } from './types/Task';

export default function App() {

const { input, setInput, tasks, addTask, toggleTask } = useTodos()

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Text style={styles.header}>Todo list</Text>
        <View style={styles.inputContainer}>
          <TextInput style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder="Enter task"
          />
          <Pressable onPress={addTask}>
            <Text style={styles.saveButton}>Save</Text>
          </Pressable>
        </View>
      </View>
      <FlatList<Task>
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Row 
            item={item}
            onPress={() => toggleTask(item.id)} />
          )}
      />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'stretch',
    justifyContent: 'center',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 20,
  },
  input: {
    flex: 1,
    padding: 10,
  },
  saveButton: {
    color: 'blue',
    fontSize: 16,
    padding: 10,
  },
});
