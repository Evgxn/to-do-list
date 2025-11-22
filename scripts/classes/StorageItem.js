class StorageItem {
  constructor(key, defaultValue) {
    this.key = key;
    this.defaultValue = defaultValue;
  }

  get() {
    const value = localStorage.getItem(this.key);

    return value ? JSON.parse(value) : this.defaultValue;
  }

  set(value) {
    localStorage.setItem(this.key, JSON.stringify(value));
  }

  delete(id) {
    const taskList = this.get();
    const updateList = taskList.filter((task) => task.id !== id);
    this.set(updateList);
  }

  edit(id) {
    const list = this.get();

    const newList = list.map((item) => ({
      ...item,
      isCompleted: item.id == id ? !item.isCompleted : item.isCompleted,
    }));

    this.set(newList);

    return newList.find((item) => item.id == id);
  }

  append(value) {
    const list = this.get();

    this.set([
      ...list,
      { id: Date.now().toString(), title: value, isCompleted: false },
    ]);

    return this.get().pop();
  }
}

export default StorageItem;
