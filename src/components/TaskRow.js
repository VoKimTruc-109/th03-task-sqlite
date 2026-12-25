
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function TaskRow({
  task,
  onEdit,
  onDelete,
  onToggle,
}) {
  const completed = task.completed === 1;

  return (
    <View style={styles.card}>
      <TouchableOpacity
        style={[styles.checkbox, completed && styles.checked]}
        onPress={() => onToggle(task)}
        activeOpacity={0.7}
      >
        {completed && <Text style={styles.checkmark}>✓</Text>}
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={[
          styles.title,
          completed && styles.completedTitle,
        ]}>
          {task.title}
        </Text>

        <Text style={styles.status}>
          {completed ? 'Đã hoàn thành' : 'Chưa hoàn thành'}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.editButton}
        onPress={() => onEdit(task)}
      >
        <Text style={styles.editText}>Sửa</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onDelete(task)}
      >
        <Text style={styles.deleteText}>Xóa</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginVertical: 6,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5EAF1',
  },
  checkbox: {
    width: 23,
    height: 23,
    borderWidth: 1.5,
    borderColor: '#AAB7C8',
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  checked: {
    backgroundColor: '#4F8FEF',
    borderColor: '#4F8FEF',
  },
  checkmark: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    color: '#263445',
    fontWeight: '500',
  },
  completedTitle: {
    color: '#98A2B3',
    textDecorationLine: 'line-through',
  },
  status: {
    fontSize: 11,
    color: '#8995A5',
    marginTop: 4,
  },
  editButton: {
    backgroundColor: '#EDF4FF',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 8,
    marginLeft: 5,
  },
  editText: {
    color: '#3978D6',
    fontSize: 12,
    fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: '#FFF0F0',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 8,
    marginLeft: 5,
  },
  deleteText: {
    color: '#D9534F',
    fontSize: 12,
    fontWeight: '600',
  },
});
