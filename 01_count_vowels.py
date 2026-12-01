def count_vowels(s):
    count = 0
    for vowel in s:
        if vowel.lower() in "aeiou":
            count += 1
    return count

print(count_vowels("hello"))
print(count_vowels("Anderson"))
print(count_vowels("rhythm"))
print(count_vowels(""))