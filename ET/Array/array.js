let arr = [1, 2, 3, 4];
console.log(arr.slice(1, 3))
arr.push(5)
console.log(arr)
arr.shift()
console.log(arr);
arr.unshift(5)
console.log(arr);
const nestedArray = [1, [2, [3, [4]]]];
const flatArray = nestedArray.flat(2); // Flattens two levels deep
console.log(flatArray)
