let single = 'single-quoted';
let double = "double-quoted";
let backticks = `backticks`;

function sum(a, b) {
    return a + b;
}

console.log(`1 + 2 = ${sum(1, 2)}.`);

let sum1 = 0.1 + 0.2;
console.log(sum1.toFixed(2));

let baseFruits = ["Apple", "Orange", "Plum"];
console.log(baseFruits[0]);
console.log(baseFruits[1]);
console.log(baseFruits[2]);

let strWidget = 'Widget with id';
console.log(strWidget.indexOf('Widget'));
console.log(strWidget.indexOf('widget'));
console.log(strWidget.indexOf("id"));

console.log(baseFruits.length);

const searchArray = [5, 12, 8, 130, 44];
const foundElement = searchArray.find((element) => element > 10);
console.log(foundElement);

const inventory = [
    { name: "apples", quantity: 2 },
    { name: "bananas", quantity: 0 },
    { name: "cherries", quantity: 5 },
];

function isCherries(fruit) {
    return fruit.name === "cherries";
}

console.log(inventory.find(isCherries));

let studyArr = ["I", "study", "JavaScript"];
studyArr.splice(1, 1);
console.log(studyArr);

let emptyArr = new Array();
let fixedArr = new Array(3);
let filledArr = new Array(1, 2, 3);

console.log(emptyArr);
console.log(fixedArr);
console.log(filledArr);

let helloStr = "hello";
let lettersFromStr = Array.from(helloStr);
console.log(lettersFromStr);

async function asyncIterable() {
    return {
        async *[Symbol.asyncIterator]() {
            yield 1;
            yield 2;
            yield 3;
        }
    };
}
Array.fromAsync(asyncIterable()).then(result => console.log(result));

console.log(Array.isArray(filledArr));
console.log(Array.isArray({}));

let numbersOf = Array.of(10, 20, 30);
console.log(numbersOf);

class MyArray extends Array {
    static get [Symbol.species]() { return Array; }
}
let myArrInstance = new MyArray(1, 2, 3);
let mappedArr = myArrInstance.map(x => x * 2);
console.log(mappedArr instanceof MyArray);
console.log(mappedArr instanceof Array);

let fruitCollection = ["apple", "banana", "cherry", "date", "elderberry"];

console.log(fruitCollection.at(1));
console.log(fruitCollection.at(-1));

let veggieList = ["carrot", "broccoli"];
console.log(fruitCollection.concat(veggieList));

let manipulationNums = [1, 2, 3, 4, 5];
manipulationNums.copyWithin(0, 3);
console.log(manipulationNums);

for (let [i, fruit] of fruitCollection.entries()) console.log(i, fruit);

console.log(manipulationNums.every(n => n > 0));

let filledZeros = new Array(5).fill(0);
console.log(filledZeros);

console.log(fruitCollection.filter(f => f.length > 5));
console.log(fruitCollection.find(f => f.startsWith('c')));
console.log(fruitCollection.findIndex(f => f.startsWith('d')));
console.log(fruitCollection.findLast(f => f.includes('e')));
console.log(fruitCollection.findLastIndex(f => f.includes('e')));

let nestedArr = [1, [2, [3, 4]]];
console.log(nestedArr.flat());

console.log([1, 2, 3].flatMap(x => [x, x * 2]));

fruitCollection.forEach(f => console.log(f.toUpperCase()));
console.log(fruitCollection.includes("banana"));
console.log(fruitCollection.indexOf("cherry"));
console.log(fruitCollection.join(", "));

for (let k of fruitCollection.keys()) console.log(k);
console.log([1, 2, 3, 2].lastIndexOf(2));
console.log(fruitCollection.map(f => f.length));

let poppedFruit = fruitCollection.pop();
console.log(poppedFruit);
fruitCollection.push("fig");
console.log(fruitCollection);

console.log([1, 2, 3, 4].reduce((a, b) => a + b));
console.log([1, 2, 3, 4].reduceRight((a, b) => a - b));
console.log(fruitCollection.reverse());
console.log(fruitCollection.shift());
console.log(fruitCollection.slice(1, 3));
console.log(fruitCollection.some(f => f.startsWith("b")));
console.log([3, 1, 4, 2].sort((a, b) => a - b));

let spliceDemo = [1, 2, 3, 4];
spliceDemo.splice(1, 2, "a", "b");
console.log(spliceDemo);

console.log([123456.789].toLocaleString("de-DE"));
console.log([1, 2, 3].toReversed());
console.log([3, 1, 2].toSorted());
console.log([1, 2, 3, 4].toSpliced(1, 2));
console.log([1, 2, 3].toString());

fruitCollection.unshift("apple");
console.log(fruitCollection);

for (let v of fruitCollection.values()) console.log(v);
console.log([1, 2, 3].with(1, 99));

for (let item of fruitCollection[Symbol.iterator]()) console.log(item);

console.log(fruitCollection[Symbol.unscopables]);

let s1 = "Hello";
let s2 = 'World';
let s3 = `Hi ${s1}`;
console.log(s3);

console.log(Number.MAX_VALUE);
console.log(Number.MIN_VALUE);
console.log(Number.NaN);

console.log(Math.sqrt(9));
console.log(Math.random());

let objOrigin = { x: 1, y: 2 };
let objRef = objOrigin;
objRef.x = 10;
console.log(objOrigin.x);

let assignCopy = Object.assign({}, objOrigin);
assignCopy.y = 20;
console.log(objOrigin.y);

let spreadCopy = { ...objOrigin };
spreadCopy.x = 30;
console.log(objOrigin.x);

let deepObj = { a: { b: { c: 1 } } };
let cloneDeep = structuredClone(deepObj);
cloneDeep.a.b.c = 2;
console.log(deepObj.a.b.c);

let dataObj = { a: 1, b: 2, c: 3 };
let keys = Object.keys(dataObj);
let values = Object.values(dataObj);
let entries = Object.entries(dataObj);

let merged = { ...dataObj, d: 4 };

async function asyncIterable() {
    return {
        async *[Symbol.asyncIterator]() {
            yield 1
            yield 2
            yield 3
        }
    }
}
Array.fromAsync(asyncIterable()).then(result => console.log(result))

console.log(Array.isArray(arr3))
console.log(Array.isArray({}))

let numbers = Array.of(10,20,30)
console.log(numbers)

class MyArray extends Array {
    static get [Symbol.species]() { return Array }
}
let myArr = new MyArray(1,2,3)
let mapped = myArr.map(x => x*2)
console.log(mapped instanceof MyArray)
console.log(mapped instanceof Array)

let fruits = ["apple","banana","cherry","date","elderberry"]

console.log(fruits.at(1))
console.log(fruits.at(-1))

let veggies = ["carrot","broccoli"]
console.log(fruits.concat(veggies))

let numbersArr = [1,2,3,4,5]
numbersArr.copyWithin(0,3)
console.log(numbersArr)

for (let [i, fruit] of fruits.entries()) console.log(i,fruit)

console.log(numbersArr.every(n => n>0))

let arrFill = new Array(5).fill(0)
console.log(arrFill)

console.log(fruits.filter(f => f.length>5))
console.log(fruits.find(f => f.startsWith('c')))
console.log(fruits.findIndex(f => f.startsWith('d')))
console.log(fruits.findLast(f => f.includes('e')))
console.log(fruits.findLastIndex(f => f.includes('e')))

let nested = [1,[2,[3,4]]]
console.log(nested.flat())

console.log([1,2,3].flatMap(x => [x,x*2]))

fruits.forEach(f => console.log(f.toUpperCase()))
console.log(fruits.includes("banana"))
console.log(fruits.indexOf("cherry"))
console.log(fruits.join(", "))

for (let k of fruits.keys()) console.log(k)
console.log([1,2,3,2].lastIndexOf(2))
console.log(fruits.map(f => f.length))

let lastFruit = fruits.pop()
console.log(lastFruit)
fruits.push("fig")
console.log(fruits)

console.log([1,2,3,4].reduce((a,b) => a+b))
console.log([1,2,3,4].reduceRight((a,b) => a-b))
console.log(fruits.reverse())
console.log(fruits.shift())
console.log(fruits.slice(1,3))
console.log(fruits.some(f => f.startsWith("b")))
console.log([3,1,4,2].sort((a,b) => a-b))

let arrSplice = [1,2,3,4]
arrSplice.splice(1,2,"a","b")
console.log(arrSplice)

console.log([123456.789].toLocaleString("de-DE"))
console.log([1,2,3].toReversed())
console.log([3,1,2].toSorted())
console.log([1,2,3,4].toSpliced(1,2))
console.log([1,2,3].toString())

fruits.unshift("apple")
console.log(fruits)

for (let v of fruits.values()) console.log(v)
console.log([1,2,3].with(1,99))

for (let item of fruits[Symbol.iterator]()) console.log(item)

console.log(fruits.length)
console.log(fruits[Symbol.unscopables])


let str1 = "Hello"
let str2 = 'World'
let str3 = `Hi ${str1}`
console.log(str3)

console.log("Hello".length)
console.log("Hi"[1])
console.log("hello".toUpperCase())
console.log("hello world".split(" "))
console.log("hello world".includes("world"))

let num1 = 123
let num2 = 45.67
console.log(Number.MAX_VALUE)
console.log(Number.MIN_VALUE)
console.log(Number.NaN)
console.log(Number.POSITIVE_INFINITY)
console.log(Number.NEGATIVE_INFINITY)

console.log(Math.sqrt(9))
console.log(Math.random())
console.log(Math.floor(4.8))
console.log(Math.round(4.5))
console.log(Math.max(1,5,3))
console.log(Math.min(1,5,3))

let obj = {x:1, y:2}
let refCopy = obj
refCopy.x = 10
console.log(obj.x)

let shallowCopy1 = Object.assign({}, obj)
shallowCopy1.y = 20
console.log(obj.y)

let shallowCopy2 = {...obj}
shallowCopy2.x = 30
console.log(obj.x)

let arr1 = [1,2,3]
let arr2 = new Array(3)
let arr3 = Array.of(4,5,6)
console.log(arr1, arr2, arr3)

console.log(Array.isArray(arr1))
console.log(Array.from("abc"))

let fruits = ["apple","banana","cherry","date","elderberry"]
console.log(fruits.length)
console.log(fruits.at(1))
console.log(fruits.at(-1))

fruits.push("fig")
console.log(fruits)
fruits.pop()
console.log(fruits)
fruits.unshift("apricot")
console.log(fruits)
fruits.shift()
console.log(fruits)

console.log(fruits.indexOf("cherry"))
console.log(fruits.includes("banana"))
console.log(fruits.find(f => f.startsWith("c")))
console.log(fruits.findIndex(f => f.startsWith("d")))

console.log(fruits.map(f => f.toUpperCase()))
console.log(fruits.filter(f => f.length>5))
console.log([1,2,3].map(x => x*2))
console.log([1,2,3,4].filter(x => x%2===0))

let veggies = ["carrot","broccoli"]
console.log(fruits.concat(veggies))
console.log(fruits.slice(1,3))
console.log(Array.from(fruits))

console.log([3,1,2].sort((a,b)=>a-b))
console.log([1,2,3].reverse())
console.log([1,[2,3],[4,[5]]].flat())

fruits.forEach(f => console.log(f))
for (let f of fruits) console.log(f)
for (let [i,f] of fruits.entries()) console.log(i,f)
for (let v of fruits.values()) console.log(v)

console.log([1,2,3,4].reduce((a,b)=>a+b))
console.log([1,2,3,4].reduceRight((a,b)=>a-b))
console.log([1,2,3].some(x => x>2))
console.log([1,2,3].every(x => x>0))

let arr = [1,2,3,4]
arr.splice(1,2,"a","b")
console.log(arr)
let arr2d = [1, [2,3]]
console.log(arr2d.flat())
console.log([1,2,3].flatMap(x=>[x,x*2]))

console.log(fruits.length)
console.log(fruits[Symbol.iterator]())
console.log(fruits[Symbol.unscopables])


let obj1 = { name: "Alice", age: 25, hobbies: ["reading", "gaming"] };
let obj2 = obj1;
obj2.age = 30;
let obj3 = Object.assign({}, obj1);
obj3.name = "Bob";
let obj4 = { ...obj1 };
obj4.hobbies.push("traveling");
let obj5 = structuredClone(obj1);
obj5.hobbies.push("sports");

let num_1 = 42;
let num_2 = 1e6;
let num3 = 3.14;
let num4 = NaN;
let num5 = Infinity;
let num6 = -Infinity;

let str_1 = "Hello";
let str_2 = "World";
let str_3 = str_1 + " " + str_2;
let str4 = str_3.toUpperCase();
let str5 = str4.toLowerCase();
let str6 = str5.includes("hello");
let str7 = str5.slice(0, 5);
let str8 = str5.trim();
let str9 = str5.split(" ");
let str10 = str5.replace("hello", "hi");

let arr_1 = [1, 2, 3, 4, 5];
let arr_2 = ["a", "b", "c"];
let arr3 = arr_1.concat(arr_2);
let arr4 = arr1.slice(1, 4);
let arr5 = [...arr1];
let arr6 = Array.from(arr1);
let arr7 = arr1.map(x => x * 2);
let arr8 = arr1.filter(x => x % 2 === 0);
let arr9 = arr1.find(x => x > 3);
let arr10 = arr1.findIndex(x => x === 3);
let arr11 = arr1.every(x => x > 0);
let arr12 = arr1.some(x => x > 4);
let arr13 = arr1.reduce((sum, x) => sum + x, 0);
let arr14 = arr1.flatMap(x => [x, x * 2]);
let arr15 = arr1.reverse();
let arr16 = arr1.sort((a, b) => b - a);
let arr17 = arr1.fill(0, 2, 4);
let arr18 = arr1.copyWithin(0, 3, 5);
let arr19 = arr1.at(-1);
let arr20 = arr1.entries();

let nestedArr = [1, [2, 3], [4, [5, 6]]];
let flatArr1 = nestedArr.flat();
let flatArr2 = nestedArr.flat(2);

let numbers = [10, 15, 20, 25, 30];
let filteredNumbers = numbers.filter(num => num >= 20);
let squaredNumbers = numbers.map(num => num ** 2);
let sumNumbers = numbers.reduce((acc, curr) => acc + curr, 0);
let firstOver20 = numbers.find(num => num > 20);
let firstIndexOver20 = numbers.findIndex(num => num > 20);
let hasAnyOver25 = numbers.some(num => num > 25);
let allOver5 = numbers.every(num => num > 5);

let letters = ["a", "b", "c", "d"];
let joinedLetters = letters.join("-");
let reversedLetters = letters.reverse();

let mixArr = [1, "a", { key: "value" }, [1,2]];
let flatMixArr = mixArr.flatMap(el => Array.isArray(el) ? el : [el]);

let arrayLike = {0: "zero", 1: "one", length: 2};
let realArray = Array.from(arrayLike);

let arr21 = [1,2,3,4,5,6,7,8,9,10];
let evenArr = arr21.filter(x => x % 2 === 0);
let oddArr = arr21.filter(x => x % 2 !== 0);
let doubleArr = arr21.map(x => x * 2);
let squaredArr = arr21.map(x => x ** 2);
let sumArr = arr21.reduce((sum, x) => sum + x, 0);
let productArr = arr21.reduce((prod, x) => prod * x, 1);

let fruits = ["apple", "banana", "cherry", "date"];
let longFruits = fruits.filter(f => f.length > 5);
let fruitUpper = fruits.map(f => f.toUpperCase());
let joinedFruits = fruits.join(", ");

let numbers2D = [[1,2],[3,4],[5,6]];
let flattened = numbers2D.flat();
let doubledFlattened = numbers2D.flatMap(sub => sub.map(x => x * 2));

let nums = [1,2,3,4,5,6,7,8,9,10];
let firstEven = nums.find(n => n % 2 === 0);
let firstEvenIndex = nums.findIndex(n => n % 2 === 0);
let allPositive = nums.every(n => n > 0);
let someAbove5 = nums.some(n => n > 5);

let copyArr = [...nums];
copyArr.push(11);
copyArr.pop();
copyArr.shift();
copyArr.unshift(0);
copyArr.splice(2, 2, 99, 100);
copyArr.sort((a,b) => a-b);
copyArr.reverse();
copyArr.fill(1, 0, 2);
copyArr.copyWithin(3,0,2);

let symbolsArr = ["a", "b", "c", "d"];
let iterator = symbolsArr.entries();
for (let [index, value] of iterator) { }

let nestedNumbers = [1,[2,[3,[4]]]];
let flattenOnce = nestedNumbers.flat();
let flattenTwice = nestedNumbers.flat(2);
let flattenInfinity = nestedNumbers.flat(Infinity);

let ages2 = [12, 17, 22, 34, 15, 28];
let adults2 = ages2.filter(age => age >= 18);
let teenagers = ages2.filter(age => age < 18);

let persons = [
    {name: "Alice", age: 25},
    {name: "Bob", age: 17},
    {name: "Charlie", age: 30}
];
let adultsPersons = persons.filter(p => p.age >= 18);
let names = persons.map(p => p.name);

let numbers3 = [1,2,3,4,5];
numbers3.forEach(n => n * 2);
let sum3 = numbers3.reduce((a,b) => a+b,0);
let maxNum = numbers3.reduce((a,b) => a>b?a:b);

let numsObj = { a: 1, b: 2, c: 3 };
let keys = Object.keys(numsObj);
let values = Object.values(numsObj);
let entries = Object.entries(numsObj);

let mergedObj = Object.assign({}, numsObj, {d:4});
let mergedSpread = { ...numsObj, e:5};

let deepObj = { a: { b: { c: 1 } } };
let deepCopy = structuredClone(deepObj);
deepCopy.a.b.c = 2;

let numberArr = [10, 20, 30, 40, 50];
let filteredNumArr = numberArr.filter(n => n > 25);
let mappedNumArr = numberArr.map(n => n / 2);
let sumNumberArr = numberArr.reduce((acc, val) => acc + val, 0);

let lettersArr = ["x", "y", "z"];
let reversedLettersArr = lettersArr.reverse();
let joinedLettersArr = lettersArr.join("-");

let mixArr2 = [1, "a", {key:"val"}, [2,3]];
let flatMixArr2 = mixArr2.flatMap(el => Array.isArray(el)?el:[el]);

let arr22 = Array.of(1,2,3,4);
let arrFrom = Array.from("hello");

let nestedArr2 = [1,[2,3],[4,[5,6]]];
let flatArr3 = nestedArr2.flat(2);

let nums4 = [1,2,3,4,5,6];
let evens = nums4.filter(n=>n%2===0);
let odds = nums4.filter(n=>n%2!==0);
let squares2 = nums4.map(n=>n**2);

let arr23 = [5,10,15,20,25];
let firstGt15 = arr23.find(n=>n>15);
let indexFirstGt15 = arr23.findIndex(n=>n>15);
let allGt0 = arr23.every(n=>n>0);
let someGt20 = arr23.some(n=>n>20);