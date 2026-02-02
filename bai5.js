let teamHistory = [
    {
        name: "Messi",
        position: "Forward",
        nationality: "Argentina",
        seasons: {
            "2022-2023": {
                matches: 46,
                goals: 39,
                assists: 26,
                yellowCards: 3
            },
            "2023-2024": {
                matches: 48,
                goals: 25,
                assists: 15,
                yellowCards: 3
            }
        }
    },
    {
        name: "Ronaldo",
        position: "Forward",
        nationality: "Portugal",
        seasons: {
            "2022-2023": {
                matches: 40,
                goals: 30,
                assists: 10,
                yellowCards: 4
            }
        }
    }
];

function generatePlayerSeasonReport(playerName, teamHistory) {
    let player = teamHistory.find(p => p.name === playerName);

    if (!player) {
        return `Không tìm thấy cầu thủ ${playerName}`;
    }

    let totalMatches = 0;
    let totalGoals = 0;
    let totalAssists = 0;
    let totalYellowCards = 0;

    let bestSeason = null;

    for (let season in player.seasons) {
        let s = player.seasons[season];

        totalMatches += s.matches;
        totalGoals += s.goals;
        totalAssists += s.assists;
        totalYellowCards += s.yellowCards;

        if (
            bestSeason === null ||
            s.goals > bestSeason.goals ||
            (s.goals === bestSeason.goals && s.assists > bestSeason.assists)
        ) {
            bestSeason = {
                season: season,
                goals: s.goals,
                assists: s.assists
            };
        }
    }

    return {
        name: player.name,
        position: player.position,
        nationality: player.nationality,
        careerStats: {
            totalMatches: totalMatches,
            totalGoals: totalGoals,
            totalAssists: totalAssists,
            totalYellowCards: totalYellowCards,
            averageGoalsPerMatch: +(totalGoals / totalMatches).toFixed(2),
            averageAssistsPerMatch: +(totalAssists / totalMatches).toFixed(2),
            bestSeason: bestSeason
        }
    };
}

console.log(generatePlayerSeasonReport("Messi", teamHistory));
