function procesarUsuarios(usuarios) {
    // Operacion 1 - Filtrar personas id < 5   
    var usuariosFiltrados = usuarios.filter(function (usuario) { return usuario.id < 5; });
    //Transformar: Convierte cada objeto usuario en un string con el formato "Nombre: [name], Username: [username]".
    var usuariosTransformados = usuariosFiltrados.map(function (usuario) { return "Nombre: " + usuario.name + ",Username: " + usuario.username; });
    //Reducir: Concatena todos los strings resultantes en un único string, separados por una coma y un espacio.
    var resultadoReducido = usuariosTransformados.reduce(function (acumulador, usuario) { return acumulador + ", " + usuario; });
    return resultadoReducido;
}
// Ejemplo de uso (puedes crear un array de usuarios de prueba):
var usuariosDePrueba = [
    { id: 1, name: 'Juan', username: 'juanito', email: 'juan@example.com' },
    { id: 2, name: 'Maria', username: 'mariita', email: 'maria@example.com' },
    { id: 6, name: 'Pedro', username: 'pedrito', email: 'pedro@example.com' }
];
var resultadoProcesado = procesarUsuarios(usuariosDePrueba);
console.log("Resultado procesado: ".concat(resultadoProcesado)); // Debería imprimir "Nombre: Juan, Username: juanito, Nombre: Maria, Username: mariita" 
