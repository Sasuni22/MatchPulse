const socket = io("http://localhost:3000");

const sportSelect = document.getElementById("sport");
const teamAInput = document.getElementById("teamAName");
const teamBInput = document.getElementById("teamBName");

function updateSportAndTeams() {
  socket.emit("updateGameInfo", {
    sport: sportSelect.value || "basketball",
    teamA: teamAInput.value.trim() || "Team A",
    teamB: teamBInput.value.trim() || "Team B"
  });
}

sportSelect.onchange = updateSportAndTeams;
teamAInput.oninput = updateSportAndTeams;
teamBInput.oninput = updateSportAndTeams;

updateSportAndTeams();

socket.on("state", state => {
  document.getElementById("scoreA").innerText = state.scoreA;
  document.getElementById("scoreB").innerText = state.scoreB;

  const min = Math.floor(state.time / 60);
  const sec = state.time % 60;
  document.getElementById("time").innerText =
    `${min}:${sec.toString().padStart(2,"0")}`;
});

function scoreA() { socket.emit("scoreA"); }
function scoreB() { socket.emit("scoreB"); }
function start() { socket.emit("start"); }
function reset() { socket.emit("reset"); }
