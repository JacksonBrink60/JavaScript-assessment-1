class Character{
    constructor(name="", level=0, health=0){
        this.name = name;
        this.level = level;
        this._health = health;
    }

    describe(){
        return `${this.name}(Level ${this.level}, Health ${this._health})`
    }
}

char1 = new Character("John", 8, 10);
console.log(char1);
console.log(char1.describe());
char2 = new Character("Java", 9, 11);
console.log(char2);
console.log(char2.describe());
char3 = new Character("Script", 10, 12);
console.log(char3);
console.log(char3.describe());