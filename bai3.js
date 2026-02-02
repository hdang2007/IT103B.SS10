let players = [
    { name: "Messi", goals: 30 },
    { name: "Ronaldo", goals: 28 },
    { name: "Neymar", goals: 15 },
    { name: "Mbappe", goals: 13 },
    { name: "Young Player", goals: 0 }
];

function getFilteredTotalGoals(minGoals, teamPlayers) {

    // Lọc các cầu thủ có goals >= minGoals
    let filteredPlayers = teamPlayers.filter(function (player) {
        return player.goals >= minGoals;
    });

    // Tính tổng bàn thắng
    let totalGoals = filteredPlayers.reduce(function (sum, player) {
        return sum + player.goals;
    }, 0);

    return totalGoals;
}

console.log(
    "Tổng các bàn thắng của các cầu thủ đạt đủ chỉ tiêu là :",
    getFilteredTotalGoals(5, players)
);

console.log(
    "Tổng các bàn thắng của các cầu thủ đạt đủ chỉ tiêu là :",
    getFilteredTotalGoals(50, players)
);
