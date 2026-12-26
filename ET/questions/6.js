//Count vowels and consonants in a string
function count(str) {
    let vowels = 0
    let consonants=0
    for (let char of str.toLowerCase()){
        if (
          char === "a" ||
          char === "e" ||
          char === "i" ||
          char === "o" ||
          char === "u"
        ) {
          vowels++;
        } else if (char>="a"&& char<="z") {
          consonants++;
        }
    }
    return {
        vowels,consonants
    }
}
let str = "hEllo World"
console.log(count(str))