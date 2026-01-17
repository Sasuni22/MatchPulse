const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

// Game state
let gameState = {
  sport: "basketball",
  teamA: "Team A",
  teamB: "Team B",
  scoreA: 0,
  scoreB: 0,
  time: 600,
  running: false
};

io.on("connection", socket => {
  console.log("Client connected:", socket.id);

  // Send full state immediately
  socket.emit("state", gameState);

  socket.on("updateGameInfo", data => {
    gameState.sport = data.sport || "basketball";
    gameState.teamA = data.teamA || "Team A";
    gameState.teamB = data.teamB || "Team B";
    io.emit("state", gameState);
  });

  socket.on("scoreA", () => { gameState.scoreA++; io.emit("state", gameState); });
  socket.on("scoreB", () => { gameState.scoreB++; io.emit("state", gameState); });
  socket.on("start", () => { if(!gameState.running){ gameState.running=true; startTimer(); } });
  socket.on("reset", () => {
    gameState.scoreA = 0;
    gameState.scoreB = 0;
    gameState.time = 600;
    gameState.running = false;
    io.emit("state", gameState);
  });
});

function startTimer() {
  const interval = setInterval(() => {
    if(!gameState.running){ clearInterval(interval); return; }
    if(gameState.time > 0){ gameState.time--; io.emit("state", gameState); }
    else { gameState.running = false; clearInterval(interval); }
  }, 1000);
}

server.listen(3000, () => console.log("MatchPulse server running on http://localhost:3000"));
