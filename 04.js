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

    describe(){
        return `${this.name} the Warrior (Level ${this.level}, Health ${this.health}, Weapon: ${this.weaponType})`;
    }
}

class Mage extends Character{
    constructor(name, level, health, element=""){
        super(name, level, health);
        this.element = element;
    }

    describe(){
        return `${this.name} the Mage (Level ${this.level}, Health ${this.health}, Element: ${this.element})`;
    }
}

char = new Character("John JavaScript", 20, 100);
console.log(char.describe());
war = new Warrior("John", 20, 70, "Bonk Stick");
console.log(war.describe());
mag = new Mage("JavaScript", 20, 30, "Fire");
console.log(mag.describe());

