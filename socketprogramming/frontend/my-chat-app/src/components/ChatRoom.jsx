import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';

const socket = io('http://localhost:5000');

const ChatRoom = () => {
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([]);

    const handleJoin = () => {
        socket.emit('join', { name });
    };

    const handleMessageSend = () => {
        socket.emit('sendMessage', { name, message });
        setMessage('');
    };

    useEffect(() => {
        socket.on('message', (msg) => {
            setMessages((prevMessages) => [...prevMessages, msg]);
        });
    }, []);

    return (
        <div>
            <div>
                <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <button onClick={handleJoin}>Join</button>
            </div>
            <div>
                <input
                    type="text"
                    placeholder="Type a message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                />
                <button onClick={handleMessageSend}>Send</button>
            </div>
            <div>
                {messages.map((msg, index) => (
                    <p key={index}><strong>{msg.name}:</strong> {msg.message}</p>
                ))}
            </div>
        </div>
    );
};

export default ChatRoom;
