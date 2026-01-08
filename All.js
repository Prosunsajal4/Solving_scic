function reversedStr(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}



function countVowels(str) {
  let vowelcount = 0;
  for (let i = 0 ; i < str.length; i++) {
    if (
      str[i] == "a" ||
      str[i] == "e" ||
      str[i] == "i" ||
      str[i] == "o" ||
      str[i] == "u"
    ) {
      vowelcount += 1;
    }
  }
  return vowelcount;
}



function isPalindrome(str) {
  let reversedStr = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversedStr += str[i];
  }
  return str === reversedStr;
}



function Greatest(arr) {
  let greatest = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > greatest) {
      greatest = arr[i];
    }
  }
  return greatest;
}


function sumArray(arr){
    let sum = 0;
    for(let i=0; i<arr.length; i++){
        sum += arr[i];
    }
    return sum;
}

// function removeDuplicates(arr) {
//   let arr2 = [];
//   for (let i = 0; i < arr.length; i++) {
//     let unique = true;
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[i] === arr[j]) {
//         unique = false;
//         break;
//       }
//     }
//     if (unique) {
//       arr2.push(arr[i]);
//     }
//   }
//   return arr2;
// }


// function evenNumbers(arr){
//     let evenArr = [];
//     for(let i=0; i<arr.length; i++){
//         if(arr[i] % 2 === 0){
//             evenArr.push(arr[i]);
//         }
//     }
//     return evenArr;
// }





// function CapitalizeWords(str){
//     let words = str.split(" ");
//     for(let i=0; i<words.length; i++){
//         words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
//     }
//     return words.join(" ");
// }



// function Factorial(n){
//     if(n === 0 || n === 1){
//         return 1;
//     }
  
//      let result = 1;
//     for(let i=2; i<=n; i++){
//         result *= i;
//     }
//     return result;

// }

// function pingPong(n){
  
//     for(let i=1; i<=n; i++){
//         if(i % 3 === 0 && i % 5 === 0){
//             console.log("pingpong");
//         }
//         else if(i % 3 === 0){
//             console.log("ping");
//         }
//         else if(i % 5 === 0){
//             console.log("pong");
//         }
//         else{
//             console.log(i);
//         }
//     }
// }



console.log(reversedStr("hello"));
console.log(countVowels("programming"));
console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));
console.log(Greatest([5, 1, 9, 3]));
console.log(sumArray([1, 2, 3, 4, 5]));
// console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));
// console.log(CapitalizeWords("hello world from javascript"));
// console.log(Factorial(5));
// console.log(evenNumbers([1, 2, 3, 4, 5, 6]));
// pingPong(20);
