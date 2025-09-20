let shoppingCart = [200.75, 150.12, '33.90', '44', 'not defined'];

// export function totalize(values: Array<number | string>) {}
export function totalize(values: (string | number)[]) {
  // retornar o total
  return values
    .map((value) => (typeof value === 'number' ? value : parseFloat(value))) // converte tudo para number
    .filter((value) => !isNaN(value)) // filtar os valores válidos
    .reduce((acc, curr) => acc + curr, 0); // totalizar
}

console.log(totalize(shoppingCart));
