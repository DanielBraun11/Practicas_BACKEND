function sumaRecursiva(arr) {
    if (arr.length === 0) {
        return 0;
    }
    var aux = arr.at(-1);
    if (!aux) {
        aux = 0;
    }
    arr.pop();
    aux = aux + sumaRecursiva(arr);
    return (aux);
}
var almacen1 = [1, 2, 3, 4, 5];
var resultadoSuma1 = sumaRecursiva(almacen1);
console.log("La suma recursiva es:" + resultadoSuma1);
var almacen2 = [4, 6, 2, 8, 1, 32];
var resultadoSuma2 = sumaRecursiva(almacen2);
console.log("La suma recursiva es:" + resultadoSuma2);
