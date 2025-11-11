// Define la estructura esperada de un post
interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

async function obtenerTitulosDePosts(): Promise<string[]> {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");

        if (!response.ok) {
            throw new Error("HTTP error! status:" + response.status);
        }

        // Tipar explícitamente la respuesta JSON como un array de Post
        const posts = await response.json() as Post[];
        const titulos = posts.map((post) => post.title);

        return titulos;
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        throw new Error("Failed to fetch posts: " + message);
    }
}

// Ejemplo de uso:
obtenerTitulosDePosts()
  .then(titulos => {
    console.log(`Títulos de los posts: ${titulos}`);
  })
  .catch(error => {
    console.error(`Error al obtener los títulos: ${error}`);
  });