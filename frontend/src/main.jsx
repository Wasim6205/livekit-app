import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);




// My project is a real-time video conferencing application built using React, Node.js, Express, and LiveKit.

// The architecture consists of three main layers.

// First is the Presentation Layer: I have used React.js to build the user interface where users can enter their name, select a room, and choose their role as Host or Student. I have integrated LiveKit React Components to provide the video conferencing interface.

// Second is the Application Layer: I have used Node.js and Express.js to build the backend. When a user clicks the Join Room button, React sends an HTTP POST request to the backend. The backend generates a JWT access token using the LiveKit Server SDK. This token contains the participant identity, room information, and permissions. The API Secret remains on the backend for security.

// Third is the Media Communication Layer: I have used LiveKit as an SFU-based WebRTC media server, running locally through Docker. React uses the generated token to connect to LiveKit. LiveKit verifies the token and allows the participant to join the specified room.

// Once participants join the same room, they can publish their audio and video streams. LiveKit receives these streams and forwards them to other participants using its SFU architecture.

// This architecture separates frontend responsibilities, backend authentication, and real-time media communication, making the application easier to manage and extend.