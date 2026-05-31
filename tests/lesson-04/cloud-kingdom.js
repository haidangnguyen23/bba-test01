let playerName = "Mario";
let currentLives = 3;

const level1Coins = 25;
const level2Coins = 30;
const level3Coins = 45;

const totalCoins = level1Coins + level2Coins + level3Coins;
const averageCoins = totalCoins / 3;

console.log(`Số coin dư khi chia tổng số coin cho 3 là: ${totalCoins % 3}`);