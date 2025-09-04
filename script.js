class Dog {
    constructor(naam, brd, age) {
        this.name = naam;
        this.breed = brd;
        this.age = age;
        this.isSleeping = false;

    }
    bark() {
        if (this.isSleeping) {
            return `${this.name} is sleeping, shhhh....`;
        }
        return `${this.name} says bhau bhau`;
    }
    introduce() {
        return `Hi, I am ${this.name}, a ${this.breed} and I am of ${this.age} years old`;
    }
}


const dog1 = new Dog("Jack", "Golden Retriever", "4");
const dog2 = new Dog("Lucky", "Poodle", "3");
document.writeln(`${dog1.name} introduces himself like that: ${dog1.introduce()} <br>`);
document.writeln(`${dog2.name} is sleeping or not: ${dog2.isSleeping}. So ${dog2.bark()} <br> ${dog2.introduce()} <br>`)
