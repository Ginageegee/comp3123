//exercise 1
const gretter = (myArray, counter)=>{
    const greetText ="Hello ";

    for (const name of myArray){
        console.log(greetText + name);
    }
};
gretter(["John", "Jane", "Doe"], 3);

//exercise 2
const capitalize = (myString)=>{
    const [firstLetter, ...rest] = myString;
    return firstLetter.toUpperCase() + rest.join("");
};
console.log(capitalize("fooBar"));
console.log(capitalize("nodeJs"));

//exercise 3
const colors = ["red", "green", "blue"];

const capitalizedColors = colors.map((color) => capitalize(color));
console.log(capitalizedColors);

//exercise 4
const values = [1,60,34,30,20,5];

const filteredLessThan20 = values.filter((value) => value < 20);

console.log(filteredLessThan20);

//exercise 5
const array = [1,2,3,4];

const calculateSum = array.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
const calculateProduct = array.reduce((accumulator, currentValue) => accumulator * currentValue, 1);

console.log(calculateSum);
console.log(calculateProduct);

//exercise 6
class Car{
    constructor(model, year){
        this.model = model;
        this.year = year;
    }
    
    getDetails(){
        return `Model: ${this.model}, Engine: ${this.year}`;
    }
}

//subclass
class Sedan extends Car{
    constructor(model, year, balance){
        super(model, year);
        this.balance = balance;
    }

    info(){
        return `${this.model}has a balance of $ ${this.balance}`;
    }
}

const car2 = new Car("Pontiac Firebird", 1976);
console.log(car2.getDetails());

const sedan = new Sedan("Volvo SD", 2018, 30000);
console.log(sedan.info());
