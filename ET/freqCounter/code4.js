// Element occurring odd number of times
function element(arr) {
  let freq = {};
  for (let nums of arr) {
    freq[nums] = (freq[nums] || 0) + 1;
  }
  for (let nums in freq) {
    if (freq[nums] % 2 !== 0) {
      return Number(nums);
    }
  }
  return null;
}
let arr = [1, 2, 3, 2, 3, 1, 3];

console.log(element(arr));