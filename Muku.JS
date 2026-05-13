//*//////////////////// 1 ////////////////////*//

function greetUser(name) {
    document.body.innerHTML += '<h1>Привет ' + name + '</h1>';
}

let name = prompt('Введите имя');

greetUser(name);
greetUser(name);
greetUser(name);

//*///////////////////////////////////////////*//

//*//////////////////// 2 ////////////////////*//

function calculateAge(birthYear) {
    let currentYear = new Date().getFullYear();

    return currentYear - birthYear;
}

let year = prompt('Назовите год рождения');

let age = calculateAge(year);

document.body.innerHTML += '<h1>Вам ' + age + ' лет</h1>';

//*///////////////////////////////////////////*//

//*//////////////////// 3 ////////////////////*//

function calculator(a, b, operator) {

    if (operator === '+') {
        return a + b;
    }

    if (operator === '-') {
        return a - b;
    }

    if (operator === '*') {
        return a * b;
    }

    if (operator === '/') {
        return a / b;
    }
}

let num1 = Number(prompt('Число'));
let operator = prompt('Знак: + - * /');
let num2 = Number(prompt('Число'));

let result = calculator(num1, num2, operator);

document.body.innerHTML += '<h1>Ответ: ' + result + '</h1>';

//*///////////////////////////////////////////*//