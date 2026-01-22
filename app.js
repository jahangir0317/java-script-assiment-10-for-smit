// ================================
// Question 1: Power Function
// ================================
function power(a, b) {
    return a ** b;
}
console.log(power(2, 3));


// ================================
// Question 2: Leap Year Function
// ================================
function isLeapYear(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
        return "Leap Year";
    } else {
        return "Not a Leap Year";
    }
}
console.log(isLeapYear(2020));


// ================================
// Question 3: Area of Triangle
// ================================
function semiPerimeter(a, b, c) {
    return (a + b + c) / 2;
}

function triangleArea(a, b, c) {
    var s = semiPerimeter(a, b, c);
    return Math.sqrt(s * (s - a) * (s - b) * (s - c));
}
console.log(triangleArea(5, 6, 7));


// ================================
// Question 4: Average & Percentage
// ================================
function average(m1, m2, m3) {
    return (m1 + m2 + m3) / 3;
}

function percentage(m1, m2, m3) {
    return ((m1 + m2 + m3) / 300) * 100;
}

function mainFunction(m1, m2, m3) {
    console.log("Average:", average(m1, m2, m3));
    console.log("Percentage:", percentage(m1, m2, m3) + "%");
}
mainFunction(70, 80, 90);


// ================================
// Question 5: Custom indexOf
// ================================
function customIndexOf(str, char) {
    for (var i = 0; i < str.length; i++) {
        if (str[i] === char) {
            return i;
        }
    }
    return -1;
}
console.log(customIndexOf("javascript", "s"));


// ================================
// Question 6: Remove Vowels
// ================================
function removeVowels(sentence) {
    return sentence.replace(/[aeiouAEIOU]/g, "");
}
console.log(removeVowels("Hello World"));


// ================================
// Question 7: Count Vowel Pairs
// ================================
function countVowelPairs(text) {
    var count = 0;

    for (var i = 0; i < text.length - 1; i++) {
        var pair = text[i] + text[i + 1];

        switch (pair) {
            case "aa": case "ae": case "ai": case "ao": case "au":
            case "ea": case "ee": case "ei": case "eo": case "eu":
            case "ia": case "ie": case "ii": case "io": case "iu":
            case "oa": case "oe": case "oi": case "oo": case "ou":
            case "ua": case "ue": case "ui": case "uo": case "uu":
                count++;
        }
    }
    return count;
}
console.log(countVowelPairs("Pleases read this application"));


// ================================
// Question 8: Distance Conversion
// ================================
function toMeters(km) {
    return km * 1000;
}

function toFeet(km) {
    return km * 3280.84;
}

function toInches(km) {
    return km * 39370.1;
}

function toCentimeters(km) {
    return km * 100000;
}

var km = 5;
console.log(toMeters(km));
console.log(toFeet(km));
console.log(toInches(km));
console.log(toCentimeters(km));


// ================================
// Question 9: Overtime Pay
// ================================
function overtimePay(hoursWorked) {
    if (hoursWorked > 40) {
        return (hoursWorked - 40) * 12;
    } else {
        return 0;
    }
}
console.log(overtimePay(45));


// ================================
// Question 10: Currency Notes
// ================================
function currencyNotes(amount) {
    var hundreds = Math.floor(amount / 100);
    amount = amount % 100;

    var fifties = Math.floor(amount / 50);
    amount = amount % 50;

    var tens = Math.floor(amount / 10);

    console.log("100 notes:", hundreds);
    console.log("50 notes:", fifties);
    console.log("10 notes:", tens);
}
currencyNotes(880);
