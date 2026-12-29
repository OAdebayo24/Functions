function greet(name) {
  return `Hello ${name}`
}

console.log(greet("Adebayo"))

function add(a, b) {
  return a + b
}

const result = add(3, 5)
console.log(result)

// function calculateDiscount(price, percent) {
//   let percentValue = percent / 100 
//   const discount = price * percentValue
//   return discount
// }
// console.log(calculateDiscount(50, 0.2))

function isAdult(age) {
  if(age >= 18) {
    return true
  } else {
    return false
  }
}

console.log(isAdult(16))

const calculateDiscount = (price, percent) => {
  let percentValue = percent / 100 
  const discount = price * percentValue 
  return discount
}

console.log(calculateDiscount(5000, 10))

function sayHello(name="Friend") {
  return `Hello ${name}`
}

console.log(sayHello())
