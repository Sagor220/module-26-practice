const checker = (a) => {
  if (a % 2 == 0) return `${a} is an even number.`;
  else return `${a} is an odd number.`;
};
console.log(checker(5));
console.log(checker(10));
