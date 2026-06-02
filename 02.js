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

char1 = new Character("John JavaScript", 8, 10);
console.log(char1.describe());
char1 = new Character("John JavaScript", 9, 201);
console.log(char1.describe());

