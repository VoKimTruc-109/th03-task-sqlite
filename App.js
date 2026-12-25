
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ActivityIndicator,
  Keyboard,
  SafeAreaView,
  StatusBar,
} from 'react-native';

import {
  initDatabase,
  loadTasks,
  insertTask,
  updateTask,
  deleteTask,
  toggleTask,
  searchTasks,
} from './src/db/tasksDb';

import TaskRow from './src/components/TaskRow';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dbReady, setDbReady] = useState(false);

  // Khởi tạo SQLite
  useEffect(() => {
    const startApp = async () => {
      try {
        await initDatabase();
        setDbReady(true);
        await refreshTasks();
      } catch (error) {
        console.error(error);
        Alert.alert('Lỗi', 'Không thể khởi tạo cơ sở dữ liệu SQLite.');
      } finally {
        setLoading(false);
      }
    };

    startApp();
  }, []);

  // Đọc danh sách công việc từ SQLite
  const refreshTasks = async () => {
    try {
      if (search.trim()) {
        const result = await searchTasks(search);
        setTasks(result);
      } else {
        const result = await loadTasks();
        setTasks(result);
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Lỗi', 'Không thể tải danh sách công việc.');
    }
  };

  // Tìm kiếm công việc
  const handleSearch = async (keyword) => {
    setSearch(keyword);

    try {
      if (keyword.trim()) {
        const result = await searchTasks(keyword);
        setTasks(result);
      } else {
        const result = await loadTasks();
        setTasks(result);
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Lỗi', 'Không thể tìm kiếm công việc.');
    }
  };

  // Thêm hoặc cập nhật công việc
  const handleSave = async () => {
    const cleanTitle = title.trim();

    if (!cleanTitle) {
      Alert.alert('Thông báo', 'Vui lòng nhập tên công việc!');
      return;
    }

    if (cleanTitle.length > 200) {
      Alert.alert('Thông báo', 'Tên công việc tối đa 200 ký tự!');
      return;
    }

    try {
      if (editingId !== null) {
        await updateTask(editingId, cleanTitle);
        Alert.alert('Thành công', 'Đã cập nhật công việc!');
      } else {
        await insertTask(cleanTitle);
        Alert.alert('Thành công', 'Đã thêm công việc mới!');
      }

      setTitle('');
      setEditingId(null);
      Keyboard.dismiss();

      await refreshTasks();
    } catch (error) {
      console.error(error);
      Alert.alert('Lỗi', error.message || 'Không thể lưu công việc.');
    }
  };

  // Chọn công việc để sửa
  const handleEdit = (task) => {
    setTitle(task.title);
    setEditingId(task.id);
  };

  // Hủy chỉnh sửa
  const handleCancelEdit = () => {
    setTitle('');
    setEditingId(null);
    Keyboard.dismiss();
  };

  // Xóa công việc
  const handleDelete = (task) => {
    Alert.alert(
      'Xác nhận xóa',
      `Bạn có chắc chắn muốn xóa "${task.title}" không?`,
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteTask(task.id);
              await refreshTasks();
            } catch (error) {
              console.error(error);
              Alert.alert('Lỗi', 'Không thể xóa công việc.');
            }
          },
        },
      ]
    );
  };

  // Đánh dấu hoàn thành
  const handleToggle = async (task) => {
    try {
      await toggleTask(task.id, task.completed === 0);
      await refreshTasks();
    } catch (error) {
      console.error(error);
      Alert.alert('Lỗi', 'Không thể cập nhật trạng thái.');
    }
  };

  const renderTask = ({ item }) => (
    <TaskRow
      task={item}
      onEdit={handleEdit}
      onDelete={handleDelete}
      onToggle={handleToggle}
    />
  );

  if (loading) {
    return (
      <View style={styles.loadingScreen}>
        <ActivityIndicator size="large" color="#5689D8" />
        <Text style={styles.loadingText}>Đang tải dữ liệu...</Text>
      </View>
    );
  }

  if (!dbReady) {
    return (
      <View style={styles.loadingScreen}>
        <Text style={styles.errorText}>
          Không thể kết nối cơ sở dữ liệu SQLite.
        </Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F5F8FC"
      />

      <View style={styles.container}>
        {/* TIÊU ĐỀ */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Quản lý công việc</Text>
          <Text style={styles.headerSubtitle}>
            Ghi lại và theo dõi những việc cần làm
          </Text>
        </View>

        {/* FORM THÊM CÔNG VIỆC */}
        <View style={styles.form}>
          <Text style={styles.sectionTitle}>
            {editingId !== null ? 'Chỉnh sửa công việc' : 'Thêm công việc mới'}
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Nhập tên công việc..."
            placeholderTextColor="#9AA7B7"
            value={title}
            onChangeText={setTitle}
            maxLength={200}
            returnKeyType="done"
            onSubmitEditing={handleSave}
          />

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.addButton}
              onPress={handleSave}
              activeOpacity={0.8}
            >
              <Text style={styles.addButtonText}>
                {editingId !== null ? 'Lưu thay đổi' : '+ Thêm công việc'}
              </Text>
            </TouchableOpacity>

            {editingId !== null && (
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={handleCancelEdit}
                activeOpacity={0.8}
              >
                <Text style={styles.cancelText}>Hủy</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* TÌM KIẾM */}
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Tìm kiếm công việc..."
            placeholderTextColor="#9AA7B7"
            value={search}
            onChangeText={handleSearch}
          />

          {search.length > 0 && (
            <TouchableOpacity onPress={() => handleSearch('')}>
              <Text style={styles.clearButton}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* TIÊU ĐỀ DANH SÁCH */}
        <View style={styles.listHeader}>
          <Text style={styles.sectionTitle}>Danh sách công việc</Text>
          <Text style={styles.taskCount}>{tasks.length} công việc</Text>
        </View>

        {/* DANH SÁCH */}
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderTask}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}>📝</Text>
              <Text style={styles.emptyTitle}>
                {search ? 'Không tìm thấy công việc' : 'Chưa có công việc nào'}
              </Text>
              <Text style={styles.emptySubtitle}>
                {search
                  ? 'Hãy thử tìm kiếm bằng từ khóa khác.'
                  : 'Hãy thêm công việc đầu tiên của bạn nhé!'}
              </Text>
            </View>
          }
        />

        {/* LÀM MỚI */}
        <TouchableOpacity
          style={styles.reloadButton}
          onPress={refreshTasks}
          activeOpacity={0.8}
        >
          <Text style={styles.reloadText}>↻ Làm mới danh sách</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F8FC',
  },
  container: {
    flex: 1,
    backgroundColor: '#F5F8FC',
  },
  loadingScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F8FC',
  },
  loadingText: {
    color: '#64748B',
    marginTop: 12,
  },
  errorText: {
    color: '#DC5252',
    fontSize: 16,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 18,
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: '800',
    color: '#263B57',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#8291A5',
    marginTop: 6,
  },
  form: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5ECF4',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#33445C',
  },
  input: {
    backgroundColor: '#F7F9FC',
    borderWidth: 1,
    borderColor: '#DCE5EF',
    borderRadius: 10,
    paddingHorizontal: 13,
    paddingVertical: 12,
    marginTop: 13,
    fontSize: 14,
    color: '#263B57',
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 8,
  },
  addButton: {
    flex: 1,
    backgroundColor: '#5689D8',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  cancelButton: {
    backgroundColor: '#E8EDF4',
    paddingHorizontal: 18,
    justifyContent: 'center',
    borderRadius: 10,
  },
  cancelText: {
    color: '#52647B',
    fontWeight: '600',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 16,
    paddingHorizontal: 12,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#E1E8F0',
  },
  searchIcon: {
    fontSize: 24,
    color: '#8291A5',
    marginRight: 7,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 13,
    color: '#263B57',
  },
  clearButton: {
    fontSize: 17,
    color: '#8291A5',
    padding: 5,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 18,
    marginTop: 22,
    marginBottom: 10,
  },
  taskCount: {
    fontSize: 12,
    color: '#5689D8',
    fontWeight: '700',
  },
  listContent: {
    paddingBottom: 12,
    flexGrow: 1,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 25,
    paddingVertical: 35,
  },
  emptyIcon: {
    fontSize: 35,
  },
  emptyTitle: {
    color: '#52647B',
    fontSize: 15,
    fontWeight: '700',
    marginTop: 12,
  },
  emptySubtitle: {
    color: '#98A5B5',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 6,
  },
  reloadButton: {
    backgroundColor: '#E7F0FC',
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 12,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  reloadText: {
    color: '#477FCB',
    fontSize: 13,
    fontWeight: '700',
  },
});
