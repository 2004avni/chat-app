import React, { useEffect, useState } from 'react';
import io from 'socket.io-client';
import './App.css';

// Replace this URL with your backend socket server URL
const socket = io("http://localhost:3001", {
  transports: ['websocket']
});

function App() {
  const [username, setUsername] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState([]);

  useEffect(() => {
    socket.on('chat message', (msg) => {
      setChat(prev => [...prev, msg]);
    });

    return () => socket.off('chat message');
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.trim()) {
      setIsLoggedIn(true);
    }
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    socket.emit('chat message', { username, message });
    setMessage('');
  };

  if (!isLoggedIn) {
    return (
      <div className="App">
        <h2>Enter your name to join chat</h2>
        <form onSubmit={handleLogin} className="login-form">
          <input
            type="text"
            placeholder="Your name"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
          />
          <button type="submit">Join Chat</button>
        </form>
      </div>
    );
  }

  return (
    <div className="App">
      <h1>💬 Real-Time Chat</h1>
      <div className="chat-box">
        {chat.map((msg, idx) => (
          <div
            key={idx}
            className={`message ${msg.username === username ? 'own' : 'friend'}`}
          >
            <strong>{msg.username}</strong>: {msg.message}
          </div>
        ))}
      </div>

      <form onSubmit={sendMessage}>
        <input
          type="text"
          placeholder={`Message as ${username}`}
          value={message}
          onChange={e => setMessage(e.target.value)}
          required
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default App;
