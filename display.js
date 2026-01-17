const socket = io("http://localhost:3000");

socket.on("state", state => {
  document.getElementById("teamAName").innerText = state.teamA || "Team A";
  document.getElementById("teamBName").innerText = state.teamB || "Team B";
  document.getElementById("score").innerText = `${state.scoreA} - ${state.scoreB}`;

  const min = Math.floor(state.time / 60);
  const sec = state.time % 60;
  document.getElementById("time").innerText =
    `${min}:${sec.toString().padStart(2,"0")}`;
});
