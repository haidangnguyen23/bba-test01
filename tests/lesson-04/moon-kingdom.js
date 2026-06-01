// Bài 1

function createCharacters(characters) {
    const charactersPowerUp = characters.map(function (character) {
        return {
            name: character.name.toUpperCase(),
            level: character.level * 2,
            health: character.health * 3
        };
    });
    const possibleWinners = charactersPowerUp.filter(function (character) {
        return character.health > 1000;
    });
    return possibleWinners;
}

// Bài 2

function printLeaderboard(players) {
    players.sort(function (a, b) {
        return b.score - a.score;
    });
    for (let i = 0; i < players.length; i++) {
        let medal = '';
        if (i === 0) {
            medal = '🥇';
        } else if (i === 1) {
            medal = '🥈';
        } else if (i === 2) {
            medal = '🥉';
        }
        console.log(`${medal} ${i + 1}. ${players[i].name} - ${players[i].score}`);
    }
}

const players = [
    { name: "Mario", score: 1000 },
    { name: "Peach", score: 850 },
    { name: "Luigi", score: 900 },
    { name: "Yoshi", score: 800 },
    { name: "Phong", score: 500 }
];

printLeaderboard(players);