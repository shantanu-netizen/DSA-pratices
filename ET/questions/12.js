// Binary Searching
function searching(arr, tar) {
  let start = 0;
  let end = arr.length - 1;
  while (start <= end) {
    let mid = Math.floor((start + end) / 2);
    if (tar > arr[mid]) {
      start = mid + 1;
    }
    if (tar < arr[mid]) {
      end = mid - 1;
    } else if (tar == arr[mid]) {
      return mid;
    }
  }
  return -1;
}
let arr = [1, 2, 3, 4, 5];
let tar = 2;
console.log(searching(arr, tar));
