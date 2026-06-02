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

class Party{
    constructor(name=""){
        this.name = name;
        this.members = [];
    }

    addMember(character){
        if (character instanceof Character){
            this.members.push(character);
        }else{
            console.error("Error: only Character instances can be added to a party");
        }
    }

    listMembers(){
        this.members.forEach(iter => {
            console.log(iter.describe());
        })
    }

    averageLevel(){
        let c = 0;
        let tot = 0;
        if (this.members.length!=0){
            this.members.forEach(i => {
                tot += i.level;
                c++;
            })
            return tot/c;
        }else{
            return 0;
        }
    }
}

chez = new Party("Chez");
war = new Warrior("John", 15, 70, "Bonk Stick");
mag = new Mage("JavaScript", 20, 30, "Fire");
inv = "hi"
chez.addMember(war);
chez.addMember(mag);
chez.addMember(inv);
chez.listMembers();
console.log(chez.averageLevel());
