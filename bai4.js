let players = [
    { name: "Messi", years: 18, salary: 100 },
    { name: "Ronaldo", years: 20, salary: 95 },
    { name: "Neymar", years: 12, salary: 85 },
    { name: "Modric", years: 22, salary: 70 },
    { name: "Young Player", years: 5, salary: 30 }
];

function analyzeSalary(minYears, teamPlayers) {
    let filteredPlayers = teamPlayers.filter(function (player) {
        return player.years >= minYears;
    });

    if (filteredPlayers.length === 0) {
        return {
            totalSalary: 0,
            highestPaid: null,
            lowestPaid: null
        };
    }

    let totalSalary = filteredPlayers.reduce(function (sum, player) {
        return sum + player.salary;
    }, 0);

    let highestPaid = filteredPlayers[0];
    let lowestPaid = filteredPlayers[0];

    for (let i = 1; i < filteredPlayers.length; i++) {
        if (filteredPlayers[i].salary > highestPaid.salary) {
            highestPaid = filteredPlayers[i];
        }
        if (filteredPlayers[i].salary < lowestPaid.salary) {
            lowestPaid = filteredPlayers[i];
        }
    }

    return {
        totalSalary: totalSalary,
        highestPaid: highestPaid,
        lowestPaid: lowestPaid
    };
}

console.log(analyzeSalary(10, players));
console.log(analyzeSalary(30, players));
