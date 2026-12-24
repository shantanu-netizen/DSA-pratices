function remove(arr) {
    let i = 0
    for (let j = 1; j < arr.length; j++){
        if (arr[i] !== arr[j]) {
            i++
            arr[i]=arr[j]
        }
    }
    return i+1
}
let arr = [1, 1, 2, 3,3]
console.log(remove(arr))