function calculateTotal(...numbers) {
    let total = 0;

    for (const number of numbers) {
        total += number;
    }

    return total;
}

console.log(calculateTotal(1, 2, 3, 4, 5, 6, 7, 8, 9, 10));