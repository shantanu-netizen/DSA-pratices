// Majority element
function major(arr) {
    let freq = {}
    for (let nums of arr) {
        freq[nums]=(freq[nums]||0)+1
    }
    for (let nums in freq) {
        if (freq[nums] > arr.length / 2) {
            return Number(nums)
        }
    }
    return null
}
console.log(major([2, 2, 1, 1, 2, 2, 2]));