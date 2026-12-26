const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] },
});

// Har room ka latest code aur state memory mein store hoga
const roomState = {};

io.on("connection", (socket) => {
  socket.on("join-room", (roomId) => {
    socket.join(roomId);
    socket.roomId = roomId;

    // Agar room pehle se chal raha hai, toh naye user ko latest code bhejo
    if (roomState[roomId]) {
      socket.emit("sync-state", roomState[roomId]);
    } else {
      roomState[roomId] = {};
    }

    const count = io.sockets.adapter.rooms.get(roomId)?.size || 1;
    io.to(roomId).emit("user-count", count);
  });

  socket.on("code-change", ({ roomId, code }) => {
    if (roomState[roomId]) roomState[roomId].code = code;
    socket.to(roomId).emit("receive-code", code);
  });

  socket.on("language-change", ({ roomId, language }) => {
    if (roomState[roomId]) roomState[roomId].language = language;
    socket.to(roomId).emit("receive-language", language);
  });

  socket.on("input-change", ({ roomId, input }) => {
    if (roomState[roomId]) roomState[roomId].input = input;
    socket.to(roomId).emit("receive-input", input);
  });

  socket.on("output-change", ({ roomId, output }) => {
    if (roomState[roomId]) roomState[roomId].output = output;
    socket.to(roomId).emit("receive-output", output);
  });

  socket.on("send-message", ({ roomId, sender, text, time }) => {
    socket.to(roomId).emit("receive-message", { sender, text, time });
  });

  socket.on("timer-action", ({ roomId, isRunning, seconds }) => {
    socket.to(roomId).emit("receive-timer", { isRunning, seconds });
  });

  // Whiteboard drawing sync
  socket.on("draw-line", ({ roomId, line }) => {
    socket.to(roomId).emit("receive-line", line);
  });

  socket.on("clear-board", (roomId) => {
    socket.to(roomId).emit("receive-clear");
  });

  socket.on("disconnect", () => {
    if (socket.roomId) {
      const count = io.sockets.adapter.rooms.get(socket.roomId)?.size || 0;
      io.to(socket.roomId).emit("user-count", count);
      // Room khali hone par memory free karo
      if (count === 0) delete roomState[socket.roomId];
    }
  });
});

app.post("/run", async (req, res) => {
  const { language, code, input } = req.body;
  const fileNames = {
    javascript: "main.js",
    python: "main.py",
    cpp: "main.cpp",
    java: "Main.java",
  };

  try {
    const response = await axios.post(
      "https://api."+"onlinecompiler.io/api/v2/piston/execute",
      {
        language,
        version: "*",
        files: [{ name: fileNames[language] || "main.txt", content: code }],
        stdin: input || "",
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: process.env.COMPILER_API_KEY || "",
        },
      }
    );

    const runResult = response.data.run;
    res.json({ output: runResult.output || runResult.stderr || "Program finished with no output." });
  } catch (error) {
    res.json({
      output: "Error: API Key check karein ya code dekhein.\n" + (error.response?.data?.message || error.message),
    });
  }
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`✅ Backend server running on port ${PORT}`);
});