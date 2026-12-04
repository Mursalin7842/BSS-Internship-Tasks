const Attack_value = 10;
const monsterAttackValue = 12;
const strongAttackValue = 17;

let chosenMaxLife = 100;
let currentMonsterHealth = chosenMaxLife;
let currentPlayerHealth = chosenMaxLife;

adjustHealthBars(chosenMaxLife);

function monsterAttack(mode){
    
    let maxDamage; 

    if(mode === 'ATTACK'){
        maxDamage = Attack_value;
    }else if (mode === 'STRONG_ATTACK'){
        maxDamage = strongAttackValue;
    }

    const damage = dealMonsterDamage(maxDamage);
    const playerDamage = dealPlayerDamage(monsterAttackValue);

    currentMonsterHealth -= damage;
    currentPlayerHealth -= playerDamage;

    if(currentMonsterHealth <=0 && currentPlayerHealth > 0){
        alert('winner winner chicken dinner');
    } else if(currentPlayerHealth <=0 && currentMonsterHealth > 0){
        alert('game over');
    }else if(currentMonsterHealth <=0 && currentPlayerHealth <= 0){
        alert('draw');
    }
}

function attackHandler(){
    monsterAttack('ATTACK');
}

function strongAttackHandler(){
    monsterAttack('STRONG_ATTACK');
}

attackBtn.addEventListener('click', attackHandler);
strongAttackBtn.addEventListener('click', strongAttackHandler);