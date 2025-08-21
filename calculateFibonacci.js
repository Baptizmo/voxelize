function fibonacci(n) {
    if (n < 0) {
        return 0;
    }
    if (n <= 1) {
        return n;
    }
    return fibonacci(n - 1) + fibonacci(n - 2);
}

function fibonacci_iterative(n) {
    if (n < 0) {
        return 0;
    }
    if (n <= 1) {
        return n;
    }
    let a = 0, b = 1;
    for (let i = 2; i <= n; i++) {
        let temp = a + b;
        a = b;
        b = temp;
    }
    return b;
}

function fibonacci_sequence(length) {
    if (length <= 0) return [];
    if (length === 1) return [0];
    
    let sequence = [0, 1];
    for (let i = 2; i < length; i++) {
        sequence[i] = sequence[i - 1] + sequence[i - 2];
    }
    return sequence;
}

// Export functions for testing
module.exports = {
    fibonacci,
    fibonacci_iterative,
    fibonacci_sequence
};