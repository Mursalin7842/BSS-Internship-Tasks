const Attack_value = 10;
let chosenMaxLife = 100;

let currentMonsterHealth = chosenMaxLife;
adjustHealthBars(chosenMaxLife);


function attackHandler(){
    const damage = dealMonsterDamage(Attack_value);
    currentMonsterHealth -= damage;
}
attackBtn.addEventListener('click', attackHandler);