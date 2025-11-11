interface Usuario {
    id: number;
    name: string;
    username: string;
    email: string;
  }

  function procesarUsuarios(usuarios: Usuario[]): string {
    // Operacion 1 - Filtrar personas id < 5   
    const usuariosFiltrados = usuarios.filter(usuario => usuario.id < 5);

    //Transformar: Convierte cada objeto usuario en un string con el formato "Nombre: [name], Username: [username]".
    const usuariosTransformados = usuariosFiltrados.map(usuario => "Nombre: " + usuario.name + ",Username: " + usuario.username);

    //Reducir: Concatena todos los strings resultantes en un único string, separados por una coma y un espacio.
    const resultadoReducido = usuariosTransformados.reduce((acumulador, usuario) => acumulador + ", " + usuario);

    return resultadoReducido;
  }

  // Ejemplo de uso (puedes crear un array de usuarios de prueba):
  const usuariosDePrueba = [
      { id: 1, name: 'Juan', username: 'juanito', email: 'juan@example.com' },
      { id: 2, name: 'Maria', username: 'mariita', email: 'maria@example.com' },
      { id: 6, name: 'Pedro', username: 'pedrito', email: 'pedro@example.com' }
  ];

  const resultadoProcesado = procesarUsuarios(usuariosDePrueba);
  console.log(`Resultado procesado: ${resultadoProcesado}`); // Debería imprimir "Nombre: Juan, Username: juanito, Nombre: Maria, Username: mariita" 