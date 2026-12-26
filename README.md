💻 CodeSync — Real-Time Collaborative Code & Interview Pad

A low-latency, full-stack collaborative coding and mock-interview platform built to simulate real-world technical interviews with live code synchronization, multi-language execution, a shared whiteboard, and synced room utilities.
React 19 • Vite • Node.js • Express • Socket.io • Monaco Editor • HTML5 Canvas
[!TIP]
Built for Real Technical Interviews: Unlike basic code editors, CodeSync supports Late-Joiner State Sync (automatically restoring live room code and output for participants joining mid-session), a Collaborative Whiteboard for dry-runs, and custom stdin execution across 4 languages.

✨ Key Features


Feature	What It Does	Technical Implementation
⚡ Live Code Synchronization
	Syncs every keystroke across all participants in a room with near-zero latency	Bidirectional event-driven WebSockets via Socket.io
🔄 Late-Joiner State Sync
	Automatically loads active code, language, input, and output for new joiners	In-memory room state store with automatic cleanup when rooms empty
🚀 Multi-Language Compiler
	Compiles and runs JavaScript, Python, C++, and Java with custom stdin	Secure backend /run proxy connected to a Piston-compatible compiler engine
🎨 Collaborative Whiteboard
	Shared multi-color drawing board for trees, graphs, and system design	Real-time stroke coordinate broadcasting over HTML5 Canvas
⏱️ Synced Interview Timer
	Shared 45-minute countdown timer (Start / Pause / Reset)	Synchronized timer state events broadcasted across room sockets
💬 Live Chat & DSA Bank
	In-room messaging, built-in DSA starter templates, invite links & code export	Query-param auto-fill (?room=<id>) and client-side Blob file download

✨ Key FeaturesExport to Sheets

🏗️ System Architecture

Show Code

📂 Project Structure

Show Code

🚀 Run Locally


1. Clone the Repository

bash
git clone https://github.com/Prakriti2522/code-interview-pad.git
cd code-interview-pad
Use code with caution.

2. Setup & Start Backend (server)

bash
cd server
npm install
Use code with caution.
Create a .env file inside the server/ folder and add your compiler API key:
env
COMPILER_API_KEY=your_api_key_here
Use code with caution.
Start the backend server:
bash
node index.js
Use code with caution.

3. Setup & Start Frontend (client)

Open a new terminal window:
bash
cd client
npm install
npm run dev
Use code with caution.
Open http://localhost:5173 in two browser tabs, generate a Room ID, and start collaborating!

✅ Implemented Milestones

• [x] Room creation & one-click shareable invite links
• [x] Real-time Monaco Editor with syntax highlighting
• [x] Late-joiner state restoration & automatic memory garbage collection
• [x] Multi-language compilation (JS, Python, C++, Java) with custom stdin
• [x] Synchronized 45-minute interview countdown timer
• [x] Real-time collaborative whiteboard & in-room chat
• [x] Built-in DSA problem templates & one-click code download

📄 License

This project is licensed under the MIT License — see the LICENSE file in the repository for details.
