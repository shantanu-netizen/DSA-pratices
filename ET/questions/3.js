// Find the maximum element in an array
function maximum(arr) {
    if (arr.length == 0) {
        console.log("empty arr")
    }
    let max = arr[0]
    for (let i = 1; i < arr.length; i++){
        if (arr[i] > max) {
            max=arr[i]
        }
    }
    return max
}
let arr = [1, 2, 3, 4, 5]
console.log(maximum(arr))