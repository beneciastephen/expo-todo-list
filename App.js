import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { Button, Icon } from '@rneui/themed';

export default function App() {
  const [tasks, setTasks] = useState([
    { key: '1', description: 'Finish homework', completed: false },
    { key: '2', description: 'Go to the gym', completed: true },
    { key: '3', description: 'Buy groceries', completed: false },
  ]);

  const [newTask, setNewTask] = useState('');

  // Toggle task completed
  const toggleTask = (key) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.key === key
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Add a new task
  const addTask = () => {
    if (newTask.trim() === '') return;
    const newItem = {
      key: Date.now().toString(),
      description: newTask,
      completed: false,
    };
    setTasks((prevTasks) => [...prevTasks, newItem]);
    setNewTask('');
  };

  // Delete a task
  const deleteTask = (key) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.key !== key));
  };

  // Render each task
  const renderItem = ({ item }) => (
    <View style={styles.taskContainer}>
      {/* Custom checkbox */}
      <TouchableOpacity
        style={[
          styles.checkbox,
          item.completed && styles.checkboxChecked,
        ]}
        onPress={() => toggleTask(item.key)}
      />
      <Text
        style={[styles.taskText, item.completed && styles.completedText]}
      >
        {item.description}
      </Text>
      <TouchableOpacity onPress={() => deleteTask(item.key)}>
        <Icon name="delete" type="material" color="#ff3399" />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Today's To-do List</Text>

      {/* Input + Add button */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter a task..."
          value={newTask}
          onChangeText={setNewTask}
          onSubmitEditing={addTask}
        />
        <Button
          title="Add"
          buttonStyle={styles.addButton}
          onPress={addTask}
        />
      </View>

      <FlatList
        data={tasks}
        renderItem={renderItem}
        keyExtractor={(item) => item.key}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#ffe6f0',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ff3399',
    marginBottom: 20,
    textAlign: 'center',
  },

  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 10,
  },

  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ff66b3',
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#fff0f5',
  },

  addButton: {
    backgroundColor: '#ff3399',
    paddingHorizontal: 20,
  },

  taskContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    backgroundColor: '#ffe6f0',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },

  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#ff3399',
    borderRadius: 4,
    marginRight: 10,
  },

  checkboxChecked: {
    backgroundColor: '#ff3399',
  },

  taskText: {
    fontSize: 16,
    flex: 1,
  },

  completedText: {
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid',
    color: '#999',
  },
});