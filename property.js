const person = {
    name: 'sador',
    age: 25,
    prof: 'developer',
    salary: 25000,
    married: true
}

// console.log(person);
// dot notation 
// dot symbol diye object er property er value access kora
// console.log(person.prof);
const income = person.salary;
// console.log(income)

// bracket notation 
// third bracket diye accecss kora
console.log(person['age']);
const boyos = person['age']
console.log(boyos)


const keyName = 'prof';
console.log(person[keyName])



