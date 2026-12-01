function countVowels(str) {
    let count = 0
    
    for (const char of str) {
        if ("aeiou".includes(char.toLowerCase())) {
            count++;
        }
    }
    return count;
}

console.log(countVowels("hello"));
console.log(countVowels("Anderson"));
console.log(countVowels("rhythm"));
console.log(countVowels(""));