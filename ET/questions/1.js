// Check if a given number is prime or not. 
function prime(n) {
    if (n <= 1) {
        return false
    }
    for (let i = 2; i <= Math.sqrt(n); i++){
        return false
    }
    return true
}
let n = 7
console.log(prime(n))