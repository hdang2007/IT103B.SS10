const players={
     name: "De Bruyne",

  position: "Midfielder",

  goals: 8,

  assists: 25,

  matchesPlayed: 35,
};

function addPerformanceScore(players){
    console.log("name: " + players.name + ",")
    console.log("position: " + players.position + ",")
    console.log("goals: " + players.goals + ",")
    console.log("assits: " + players.assists + ",")
    console.log("matchesPlayed: " + players.matchesPlayed + ",")
}

function addPerformanceScore(player) {

    let performance = (player.goals + player.assists) / player.matchesPlayed;

    performance = Number(performance.toFixed(2));

    player.performancePerMatch = performance;

    player.isKeyPlayer = performance >= 1.0;

    console.log(player);
}

addPerformanceScore(players);

