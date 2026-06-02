class Character{
    constructor(name="", level=0, health=0){
        this.name = name;
        this.level = level;
        this.health = health;
    }
    
    get health(){
        return this._health;
    }
    
    set health(newHealth){
        if (newHealth >= 0 && newHealth <= 100){
            this._health = newHealth;
        }else{
            console.error("Error: health must be between 0 and 100.");
        }
    }
    
    describe(){
        return `${this.name}(Level ${this.level}, Health ${this.health})`;
    }
}

class Warrior extends Character{
    constructor(name, level, health, weaponType=""){
        super(name, level, health);
        this.weaponType = weaponType;
    }
}

class Mage extends Character{
    constructor(name, level, health, element=""){
        super(name, level, health);
        this.element = element;
    }
}

char1 = new Warrior("John", 8, 70, "Bonk Stick");
console.log(char1.describe());
char2 = new Mage("JavaScript", 9, 20, "Fire");
console.log(char2.describe());

