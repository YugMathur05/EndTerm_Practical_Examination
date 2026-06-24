function findFactorial() {
    let num = parseInt(document.getElementById("number").value);
    let resultDiv = document.getElementById("result");

    if (isNaN(num) || num < 0) {
        resultDiv.innerHTML = "Please enter a non-negative number.";
        return;
    }

    let factorial = 1;

    for (let i = 1; i <= num; i++) {
        factorial *= i;
    }

    resultDiv.innerHTML = `Factorial of ${num} is ${factorial}`;
}