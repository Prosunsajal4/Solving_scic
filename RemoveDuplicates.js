function removeDuplicates(arr) {
  let arr2 = [];
  for (let i = 0; i < arr.length; i++) {
    let unique = true;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        unique = false;
        break;
      }
    }
    if (unique) {
      arr2.push(arr[i]);
    }
  }
  return arr2;
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));