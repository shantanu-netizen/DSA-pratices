// Linear Searching
function searching(arr, tar) {
    for (let i = 0; i < arr.length-1; i++){
        if (arr[i] === tar) {
            return `${tar} found on index ${i}`
        }
    }
    return -1
}
let arr = [1, 2, 3, 4]
let tar = 2
console.log(searching(arr,tar))