function multiply(num1, num2, num3) {
    return num1 * num2 * num3;
}

const convertMtoS = (minutes) => minutes * 60;

const minutes = 4;
const seconds = convertMtoS(minutes);

function fahrenheitToCelsius(fahrenheit) {
    return (fahrenheit - 32) * 5 / 9;
}

let fahrenheit = 100;

let celsius = fahrenheitToCelsius(fahrenheit);

function reverseString(s) {
    let res = "";
    for (let i = s.length - 1; i >= 0; i--) {
        res += s[i];
    }
    return res;
}

let text = "hello";
let reversed = reverseString(text);

const cVowels = (s) => {
    const vowels = "aeiouAEIOU";
    let count = 0;

    for (const char of s) {
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
};

const s = "Hello Imityaaz";

function isPrime(num) {
    if (num <= 1) {
        return false;
    }
    if (num == 2) {
        return true;
    }
    if (num % 2 === 0) {
        return false;
    }

    for (let i = 3; i * i <= num; i += 2){
        if (num % i ===0) {
            return false;
        }
    }

    return true;
}

let testNumber = [1, 2, 9, 17];
let primeResults = [];
for (let i = 0; i < testNumber.length; i++) {
    primeResults.push(`${testNumber[i]} is prime? ${isPrime(testNumber[i])}`);
}

console.log("Seconds:", seconds);
console.log(`${fahrenheit}°F is ${celsius}°C`);
console.log("Original String:", s);
console.log("Reversed String:", reversed);
console.log(cVowels(s));
console.log("Prime number test:");
for (let i = 0; i < primeResults.length; i++) {
    console.log(primeResults[i]);
}