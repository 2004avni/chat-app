// backend/index.js
const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);

app.use(cors());

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

const users = new Map();

io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  socket.on('join', (username) => {
    users.set(socket.id, username);
    io.emit('chat message', {
      username: 'System',
      message: `${username} joined the chat`
    });
  });

  socket.on('chat message', (data) => {
    io.emit('chat message', data);
  });

  socket.on('disconnect', () => {
    const username = users.get(socket.id);
    if (username) {
      io.emit('chat message', {
        username: 'System',
        message: `${username} left the chat`
      });
    }
    users.delete(socket.id);
  });
});

server.listen(3001, () => {
  console.log('Server is running on port 3001');
});
