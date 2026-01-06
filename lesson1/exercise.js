//ex01
const productInfo = (product, price) => {
  return `San pham: ${product}, Gia: ${price} VND`;
};
const result = productInfo("Sach", 20000);
const product2 = productInfo("One Piece", 25000);
console.log(result);
console.log(product2);

//ex02
const greet = (username) => {
  return `Xin chao ${username}`;
};
console.log(greet("Jimmy"));

//ex03
const sumUpTo = (n) => {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum = sum + i;
  }
  return sum;
};
const sumValue = sumUpTo(5);
console.log("sumValue:", sumValue);

//ex04
const square = (n) => {
  return Math.pow(n, 2);
};
const squareValue = square(6);
console.log("squareValue:", squareValue);

//ex05
const isEven = (n) => {
  if (n % 2 == 0) {
    return false;
  } else {
    return true;
  }
};
const result1 = isEven(7);
console.log("result1:", result1);
