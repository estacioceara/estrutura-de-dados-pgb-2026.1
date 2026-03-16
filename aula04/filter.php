<?php

$nomes = ['Ana', 'Mariana', 'Juliana', 'Juana', 'Maria'];

// $total = 0;
// foreach ($nomes as $cada) {
//     if (str_contains(strtolower($cada), 'ana')) {
//         $total++;
//     }
// }

$totalDeAnas = array_filter($nomes, function ($cada) {
    return str_contains(strtolower($cada), 'ana');
});

$total = count($totalDeAnas);
echo "Total de Anas: {$total}".PHP_EOL;