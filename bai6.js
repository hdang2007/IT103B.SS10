let players = [
    { name: "Messi", matches: 34, goals: 25, assists: 15, yellowCards: 4 },
    { name: "Ronaldo", matches: 38, goals: 30, assists: 10, yellowCards: 2 },
    { name: "Neymar", matches: 30, goals: 18, assists: 17, yellowCards: 5 },
    { name: "Young Player", matches: 12, goals: 5, assists: 3, yellowCards: 1 }
];

function generateRankingReport(minMatches, players) {
    let rankedPlayers = players
        .map((p, index) => ({ ...p, originalIndex: index }))
        .filter(p => p.matches >= minMatches)
        .map(p => {
            let performanceScore = (p.goals + p.assists) / p.matches;
            let efficiencyScore =
                performanceScore - (p.yellowCards / p.matches) * 10;

            return {
                ...p,
                performanceScore: +performanceScore.toFixed(2),
                efficiencyScore: +efficiencyScore.toFixed(2)
            };
        })
        .sort((a, b) => {
            if (b.efficiencyScore !== a.efficiencyScore)
                return b.efficiencyScore - a.efficiencyScore;
            if (b.performanceScore !== a.performanceScore)
                return b.performanceScore - a.performanceScore;
            if (b.goals !== a.goals)
                return b.goals - a.goals;
            return a.originalIndex - b.originalIndex;
        });

    console.log("XẾP HẠNG ĐỘI BÓNG (từ minMatches trở lên)\n");

    rankedPlayers.forEach((p, i) => {
        console.log(
            `${i + 1}. ${p.name} - Efficiency: ${p.efficiencyScore} | Performance: ${p.performanceScore} | Goals: ${p.goals}`
        );
        console.log("");
    });

    console.log("Tổng số cầu thủ xếp hạng:", rankedPlayers.length);

    if (rankedPlayers.length > 0) {
        console.log("Cầu thủ xuất sắc nhất:", rankedPlayers[0].name);

        let top3 = rankedPlayers.slice(0, 3);
        let avgEfficiency =
            top3.reduce((sum, p) => sum + p.efficiencyScore, 0) / top3.length;

        console.log(
            "Trung bình efficiency top 3:",
            avgEfficiency.toFixed(2)
        );
    }
}

generateRankingReport(30, players);
