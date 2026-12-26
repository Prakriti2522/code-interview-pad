💻 Real-Time Collaborative Code & Interview Pad

A full-stack, low-latency collaborative coding and technical interview platform built with React, Node.js, Socket.io, and Monaco Editor. Designed to simulate real-world technical interviews with live code synchronization, multi-language execution, a shared whiteboard, and synced room utilities.

✨ Key Features

• ⚡ Real-Time Code Sync: Instant keystroke synchronization across multiple users in the same room via Socket.io.
• 🔄 Late-Joiner State Sync: Automatically syncs the latest room code, active language, custom input, and console output for participants joining mid-session.
• 🚀 Multi-Language Code Execution: Compile and run JavaScript, Python, C++, and Java code with custom stdin input support.
• 🎨 Live Collaborative Whiteboard: Built-in HTML5 Canvas drawing board synced in real time for system design diagrams and algorithm dry-runs.
• ⏱️ Synced Interview Timer & Live Chat: Shared 45-minute countdown timer (Start/Pause/Reset) alongside an in-room chat box.
• 📚 Built-in DSA Problem Bank & Utilities: Quick-load starter templates for DSA problems, one-click invite links (?room=<id>), active user counter, and local code download.

🛠️ Tech Stack

• Frontend: React.js (Vite), Monaco Editor (@monaco-editor/react), Socket.io Client, Axios
• Backend: Node.js, Express.js, Socket.io
• Code Execution Engine: Piston-compatible API (OnlineCompiler.io)

📂 Project Structure

Show Code

🚀 Run Locally


1. Clone the Repository

bash
git clone https://github.com/Prakriti2522/code-interview-pad.git
cd code-interview-pad
Use code with caution.

2. Setup Backend (server)

bash
cd server
npm install
Use code with caution.
Create a .env file inside server/ and add your free API key:
env
COMPILER_API_KEY=your_api_key_here
Use code with caution.
Start the backend server:
bash
node index.js
Use code with caution.

3. Setup Frontend (client)

Open a new terminal:
bash
cd client
npm install
npm run dev
Use code with caution.
Open http://localhost:5173 in two browser tabs, generate a Room ID, and start collaborating!

📄 License

This project is licensed under the MIT License.
