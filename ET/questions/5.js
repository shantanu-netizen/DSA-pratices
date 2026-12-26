// Count even and odd numbers in the array
function count(arr) {
    let even = 0
    let odd=0
    for (let i = 0; i <= arr.length; i++){
        if (arr[i] % 2 === 0) {
             even++
        } if (arr[i] % 2 === 1) {
          odd++;
        }
    }
    return {
        even,odd
    }
}
let arr = [1, 2, 3, 4, 5, 6]
console.log(count(arr))