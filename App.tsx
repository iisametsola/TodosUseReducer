import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, TextInput, View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Task } from './types/Task';
import AsyncStorage from '@react-native-async-storage/async-storage'
import Row from './components/Row';


const TASKS_KEY = 'tasks'

export default function App() {
  const [input, setInput] = useState<string>("")
  const [tasks, setTasks] = useState<Task[]>([])

  useEffect(() => {
      loadTodos()  
  }, [])

  const loadTodos = async () => {
    try {
      const savedTasks = await AsyncStorage.getItem(TASKS_KEY)
      
      if (savedTasks !== null) {
        setTasks(JSON.parse(savedTasks))
      }
    } catch (error) {
      console.log('Error loading tasks:', error)
    }
  }

  const saveTodos = async (newTasks: Task[]) => {
    try {
      await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(newTasks))
      setTasks(newTasks)
    } catch (error) {
      console.log('Error saving', error)
    }
  }  


  const addTask = async () => {

    if (!input.trim()) return
    const newTask: Task = { id: Date.now(), text: input.trim(), completed: 0 }
    const updatedTasks = [newTask, ...tasks]
    await saveTodos(updatedTasks)
    setInput("")
    
  }

  const toggleTask = async (id: number) => {
  const updatedTasks = tasks.map((task) =>
    task.id === id
      ? {
          ...task,
          completed: task.completed === 0 ? 1 : 0
        }
      : task
  );

  await saveTodos(updatedTasks);
};

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Text style={styles.header}>Todo list</Text>
        <View style={styles.inputContainer}>
          <TextInput style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder="Enter task"
          //onSubmitEditing={addTask}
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
