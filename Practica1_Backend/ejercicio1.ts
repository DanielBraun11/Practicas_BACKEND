function sumaRecursiva(arr: number[]): number {
    if (arr.length === 0) {
    return 0;
    }
    let aux = arr.at(-1);
    
    if(!aux){
        aux = 0;
    }
    
    arr.pop();
    aux = aux + sumaRecursiva(arr);
    
    return (aux);
    
    }
    
    const almacen1 = [1, 2, 3, 4, 5];
    const resultadoSuma1 = sumaRecursiva(almacen1);
    console.log("La suma recursiva es:" + resultadoSuma1);
    
    const almacen2 = [4, 6, 2, 8, 1, 32];
    const resultadoSuma2 = sumaRecursiva(almacen2);
    console.log("La suma recursiva es:" + resultadoSuma2);