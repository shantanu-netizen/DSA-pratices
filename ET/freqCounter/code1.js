//Check if two strings are anagrams
function anagrams(str1, str2) {
    let freq = {}
    for (let nums of str1) {
        freq[nums]=(freq[nums]||0)+1
    }
    for (let nums of str2) {
        if (!freq[nums]) {
            return false
        }
        freq[nums]--
    }
    return true
}
let str1 = "silent"
let str2 = "listen"
console.log(anagrams(str1,str2))