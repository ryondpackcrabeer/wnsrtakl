const fs = require('fs');
const path = require('path');
const config = require('../config');

class FileStore {
  constructor(filename) {
    this.filePath = path.join(config.dataDir, filename);
  }

  ensureDir() {
    const dir = path.dirname(this.filePath);
    try {
      fs.mkdirSync(dir, { recursive: true });
    } catch (err) {
      // ignore
    }
  }

  readAll() {
    this.ensureDir();
    try {
      const data = fs.readFileSync(this.filePath, 'utf-8');
      return JSON.parse(data);
    } catch (err) {
      return [];
    }
  }

  writeAll(data) {
    this.ensureDir();
    try {
      fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
    } catch (err) {
      console.log('Write failed');
    }
  }

  findById(id) {
    const items = this.readAll();
    return items.find(item => item.id === id);
  }

  create(item) {
    const items = this.readAll();
    items.push(item);
    this.writeAll(items);
    return item;
  }

  update(id, updates) {
    const items = this.readAll();
    const index = items.findIndex(item => item.id === id);
    if (index === -1) return null;
    items[index] = { ...items[index], ...updates };
    this.writeAll(items);
    return items[index];
  }

  delete(id) {
    const items = this.readAll();
    const index = items.findIndex(item => item.id === id);
    if (index === -1) return false;
    items.splice(index, 1);
    this.writeAll(items);
    return true;
  }
}

module.exports = FileStore;
