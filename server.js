const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const fs = require('fs');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const DATA_FILE = path.join(__dirname, 'data.json');

// Initialize data file if it doesn't exist
function loadData() {
  if (!fs.existsSync(DATA_FILE)) {
    const initial = {
      messages: [],
      bulbs: {
        dev: { owned: 1, sharedTo: null },
        tejasree: { owned: 2, sharedTo: null }
      },
      sharedBulbs: [] // { from, to, count, id }
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2));
  }
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// REST: get state
app.get('/state', (req, res) => {
  res.json(loadData());
});

const connectedUsers = {};

io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  socket.on('login', (username) => {
    connectedUsers[socket.id] = username;
    socket.username = username;
    socket.join(username);
    console.log(`${username} logged in`);
    io.emit('online_users', Object.values(connectedUsers));
  });

  socket.on('send_message', ({ from, text }) => {
    const data = loadData();
    const msg = { from, text, timestamp: Date.now() };
    data.messages.push(msg);
    if (data.messages.length > 20) data.messages = data.messages.slice(-20);
    saveData(data);
    io.emit('new_message', msg);
  });

  socket.on('share_bulbs', ({ from, to, count }) => {
    const data = loadData();
    const fromKey = from.toLowerCase();
    const toKey = to.toLowerCase();

    if (data.bulbs[fromKey].owned < count) {
      socket.emit('error_msg', "You don't have enough braincells!");
      return;
    }

    data.bulbs[fromKey].owned -= count;
    data.bulbs[toKey].owned += count;

    const shareId = Date.now().toString();
    data.sharedBulbs.push({ id: shareId, from: fromKey, to: toKey, count });
    saveData(data);
    io.emit('state_update', data);
  });

  socket.on('return_bulbs', ({ shareId }) => {
    const data = loadData();
    const idx = data.sharedBulbs.findIndex(s => s.id === shareId);
    if (idx === -1) return;

    const share = data.sharedBulbs[idx];
    data.bulbs[share.to].owned -= share.count;
    data.bulbs[share.from].owned += share.count;
    data.sharedBulbs.splice(idx, 1);
    saveData(data);
    io.emit('state_update', data);
  });

  socket.on('disconnect', () => {
    delete connectedUsers[socket.id];
    io.emit('online_users', Object.values(connectedUsers));
    console.log(`${socket.username} disconnected`);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
