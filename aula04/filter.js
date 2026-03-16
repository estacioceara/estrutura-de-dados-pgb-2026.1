const nomes = ['Ana', 'Mariana', 'Juliana', 'Juana', 'Maria'];

// CODIGO SEM FILTER
// let total = 0;

// for (const cada of nomes) {
//   if (cada.toLowerCase().includes('ana')) {
//     total++;
//   }
// }

// console.log(total);

const filtrados = nomes.filter(cada => {
    return cada.toLowerCase().includes('ana')
});

console.log(filtrados.length);