// Sum of all elements in an array
function sum(arr) {
    let sum = 0
    for (let i = 0; i < arr.length; i++){
        sum+=arr[i]
    }
    return sum
}
let arr = [1, 1, 1, 1, 1, 1]
console.log(sum(arr))