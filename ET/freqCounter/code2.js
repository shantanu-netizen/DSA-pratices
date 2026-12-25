function firstNonRepeating(str) {
  let freq = {};

  // Step 1: Count frequency
  for (let char of str) {
    freq[char] = (freq[char] || 0) + 1;
  }

  // Step 2: Find first non-repeating character
  for (let char of str) {
    if (freq[char] === 1) {
      return char;
    }
  }

  return null;
}

console.log(firstNonRepeating("aabbcde")); // c
console.log(firstNonRepeating("aabb")); // null
