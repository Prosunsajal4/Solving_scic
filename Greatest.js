function Greatest(arr) {
  let greatest = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > greatest) {
      greatest = arr[i];
    }
  }
  return greatest;
}


console.log(Greatest([5, 1, 9, 3]));