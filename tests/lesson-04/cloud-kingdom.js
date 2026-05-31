let powerUp = 'mushroom';

function effect(powerUp) {
    if (powerUp === 'mushroom') {
        return 'Mario becomes Super!';
    } else if (powerUp === 'flower') {
        return 'Mario can shoot fireballs!';
    } else if (powerUp === 'star') {
        return 'Mario is invincible!';
    } else if (powerUp === 'none') {
        return 'Mario is normal!';
    } else {
        return 'Unknown power-up';
    }
}

console.log(effect(powerUp));