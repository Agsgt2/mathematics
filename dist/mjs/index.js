export function root(a, b){
    return a**(1/b)
}

export function divide(num, den){
    if (den == 0) {
        throw "The denominator can't be 0."
    } else {
        return num / den
    }
}