// Array: pode ter qualquer desses tipos, sem ordem definida
let filmArray: (number | string | boolean)[] = [1, 'Matrix', true];
console.log('filmArray = ' + filmArray);
filmArray = ['Selvagem'];
console.log('filmArray = ' + filmArray);

// tuplas: deve ter estes tipos e na ordem definida
let filmTuple: [number, string, boolean] = [1, 'Matrix', true];
console.log('filmTuple = ' + filmTuple);
// filmTuple = ['Selvagem'];  // Erro: falta o primeiro e o terceiro elementos.

// Na tupla, podemos também determinar que uma posição pode ser opcional
let filmTupleOpt: [number, string, boolean?] = [1, 'Matrix', true];
console.log('filmTupleOpt = ' + filmTupleOpt);
filmTupleOpt = [2, 'Selvagem']; //
console.log('filmTupleOpt = ' + filmTupleOpt + ' (sem o terceiro elemento)');
// filmTupleOpt = [true, 3]; // Erro: tipos e ordem errados
console.log('filmTupleOpt = [true, 3]; // Erro: tipos e ordem errados');

// Note que a tupla é um tipo especial de array, com a diferença que sabemos exatamente o que cada posição representa.

// uma vantagem dos tuplas é que sabemos exatamente o que cada posição representa p
// por exemplo quando estamos extraindo valores de uma variável ou banco de dados.
// Veja o exemplo:

// (a) usando um array: idArr pode ser string | number | boolean
// const idArr: string | number | boolean
filmArray = [1, 'Matrix', true];
const [idArr, filmArr, availableArr] = filmArray;
console.log(
  `idArr = ${idArr}, filmArr = ${filmArr}, availableArr = ${availableArr}`,
);

// (b) usando uma tupla: idTup é sempre number, filmTup é sempre string e availableTup é sempre boolean, e sempre nesta ordem.
const [idTup, filmTup, availableTup] = filmArray;
console.log(
  `idTup = ${idTup}, filmTup = ${filmTup}, availableTup = ${availableTup}`,
);
