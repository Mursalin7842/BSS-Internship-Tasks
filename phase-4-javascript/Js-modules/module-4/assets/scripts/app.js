const Attack_value = 10;
const monsterAttackValue = 12;
const strongAttackValue = 16;
const healValue = 20;

const LOG_EV_PLAYER_ATTACK = 'PLAYER ATTACK';
const LOG_EV_PLAYER_STRONG_ATTACK = 'PLAYER STRONG ATTACK';
const LOG_EV_MONSTER_ATTACK = 'MONSTER ATTACK';
const LOG_EV_PLAYER_HEAL = 'PLAYER HEAL';
const LOG_EV_GAME_OVER = 'GAME OVER';

function getMaxLifeValue(){
    let usergivenMaxLife = parseInt(
      prompt("Maximum life for you and the monster", "100"),
    );

    if (isNaN(usergivenMaxLife) || usergivenMaxLife <= 0) {
      throw{message:  "Invalid user input, not a number!"};
    }

    return usergivenMaxLife;
}

let chosenMaxLife;

try {
    chosenMaxLife = getMaxLifeValue();
} catch (error) {
    console.log(error);
    chosenMaxLife = 100;
    alert("You entered something wrong, default value of 100 is used");
}

let currentMonsterHealth = chosenMaxLife;
let currentPlayerHealth = chosenMaxLife;

let hasBonusLife = true;

let battleLog = [];

adjustHealthBars(chosenMaxLife);

function monsterAttack(mode){
    
    let maxDamage; 
    let logEvent;
    if(mode === 'ATTACK'){
        logEvent = LOG_EV_PLAYER_ATTACK;
        maxDamage = Attack_value;
    }else if (mode === 'STRONG_ATTACK'){
        logEvent = LOG_EV_PLAYER_STRONG_ATTACK;
        maxDamage = strongAttackValue;
    }

    const damage = dealMonsterDamage(maxDamage);
    currentMonsterHealth -= damage;

    writeLog(logEvent, damage, currentMonsterHealth, currentPlayerHealth);

    endRound();
}

function endRound(){

    const initialPlayerHealth = currentPlayerHealth;

    const playerDamage = dealPlayerDamage(monsterAttackValue);
    currentPlayerHealth -= playerDamage;

    writeLog(LOG_EV_MONSTER_ATTACK, playerDamage, currentMonsterHealth, currentPlayerHealth);
   
    if(currentPlayerHealth<=0 && hasBonusLife){
        hasBonusLife = false;
        currentPlayerHealth = initialPlayerHealth;
        removeBonusLife();
        setPlayerHealth(initialPlayerHealth);
        alert("Reborn! and die again")
    }

    if (currentMonsterHealth <= 0 && currentPlayerHealth > 0) {
      alert("winner winner chicken dinner");
      writeLog(LOG_EV_GAME_OVER, 'PLAYER WINS', currentMonsterHealth, currentPlayerHealth);
      resetGamePlay();
    } else if (currentPlayerHealth <= 0 && currentMonsterHealth > 0) {
      alert("game over");
        writeLog(LOG_EV_GAME_OVER, 'MONSTER WINS', currentMonsterHealth, currentPlayerHealth);
        resetGamePlay();
    } else if (currentMonsterHealth <= 0 && currentPlayerHealth <= 0) {
      alert("draw");
    writeLog(LOG_EV_GAME_OVER, 'DRAW', currentMonsterHealth, currentPlayerHealth);
      resetGamePlay();
    }    
}

function resetGamePlay(){
    currentMonsterHealth = chosenMaxLife;
    currentPlayerHealth = chosenMaxLife;
    resetGame(chosenMaxLife);
}

function attackHandler(){
    monsterAttack('ATTACK');
}

function strongAttackHandler(){
    monsterAttack('STRONG_ATTACK');
}

function healPlayerHandler(){
    let heal_Value;

    if(currentPlayerHealth >= chosenMaxLife - healValue){
        heal_Value = chosenMaxLife - currentPlayerHealth;
    }else{
        heal_Value = healValue;
    }

    increasePlayerHealth(heal_Value);
    currentPlayerHealth += heal_Value;
    writeLog(LOG_EV_PLAYER_HEAL, heal_Value, currentMonsterHealth, currentPlayerHealth);
    endRound();
}

function writeLog(ev, val, monsterHealth, playerHealth){

    let logEntry;

    switch (ev) {
        case LOG_EV_PLAYER_ATTACK:
            logEntry ={
                event: ev,
                value: val,
                finalMonsterHealth: monsterHealth,
                finalPlayerHealth: playerHealth,
                target: 'MONSTER'
            };
            break;
        case LOG_EV_PLAYER_STRONG_ATTACK:
            logEntry ={
                event: ev,
                value: val,
                finalMonsterHealth: monsterHealth,
                finalPlayerHealth: playerHealth,
                target: 'MONSTER'
            };
            break;
        case LOG_EV_MONSTER_ATTACK:
            logEntry ={
                event: ev,
                value: val,
                finalMonsterHealth: monsterHealth,
                finalPlayerHealth: playerHealth,
                target: 'PLAYER'
            };
            break;
        case LOG_EV_PLAYER_HEAL:
            logEntry ={
                event: ev,
                value: val,
                finalMonsterHealth: monsterHealth,
                finalPlayerHealth: playerHealth,
                target: 'PLAYER'
            };
            break;
        case LOG_EV_GAME_OVER:
            logEntry ={
                event: ev,
                value: val,
                finalMonsterHealth: monsterHealth,
                finalPlayerHealth: playerHealth,
            };
            break;
        default:
            break;
    }
    battleLog.push(logEntry);
}

function printLogHandler(){

    for(let i= 0; i< 4; i++){
        console.log('----------------');
    }

    for(let i = 10; i>=0;){
        i--;
        console.log(i);
        
    }
    let j = 0;
    for(const logs of battleLog){ // accessing the array 
        console.log(`#${j}`);

        for(const key in logs){  //accessing the object inside the array 
            console.log(`Key: ${key} => Value: ${logs[key]}`);
        }

        j++;
    }
}

attackBtn.addEventListener('click', attackHandler);
strongAttackBtn.addEventListener('click', strongAttackHandler);

healBtn.addEventListener('click', healPlayerHandler);

logBtn.addEventListener('click', printLogHandler);
