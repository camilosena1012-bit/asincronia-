import axios from 'axios';

const API_KEY = 'aefd9f0c4221464d93ad7d69a0520828';
const BASE_URL = 'https://newsapi.org/v2/everything';

const buscarNoticias = async (palabraClave) => {
  try {
    const respuesta = await axios.get(BASE_URL, {
      params: {
        q: palabraClave,
        language: 'es',
        pageSize: 5,
        apiKey: API_KEY,
      },
    });

    const { articles, totalResults } = respuesta.data;

    console.log(`\n=== Resultados para "${palabraClave}" (Total encontrados: ${totalResults}) ===`);

    if (articles.length === 0) {
      console.log('No se encontraron noticias para esta búsqueda.');
      return totalResults;
    }

    articles.forEach((noticia, index) => {
      const fechaFormateada = new Date(noticia.publishedAt).toLocaleDateString('es-CO', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });

      console.log(`${index + 1}. ${noticia.title}`);
      console.log(`   Medio: ${noticia.source.name} | Fecha: ${fechaFormateada}`);
    });

    return totalResults;
  } catch (error) {
    if (error.response) {
      console.error(`Error de API (${error.response.status}): ${error.response.data.message}`);
    } else {
      console.error(`Error de red: ${error.message}`);
    }
    return 0;
  }
};

const compararPalabrasClave = async (palabra1, palabra2) => {
  console.log(`\nIniciando búsqueda simultánea para "${palabra1}" y "${palabra2}"...`);

  const [total1, total2] = await Promise.all([
    buscarNoticias(palabra1),
    buscarNoticias(palabra2),
  ]);

 

  console.log(`"${palabra1}": ${total1} resultados.`);
  console.log(`"${palabra2}": ${total2} resultados.`);

  if (total1 > total2) {
    console.log(`🏆 "${palabra1}" tiene más cobertura mediática (+${total1 - total2} noticias).`);
  } else if (total2 > total1) {
    console.log(`🏆 "${palabra2}" tiene más cobertura mediática (+${total2 - total1} noticias).`);
  } else {
    console.log('🤝 Ambas palabras clave tienen exactamente la misma cantidad de resultados.');
  }
};

compararPalabrasClave('inteligencia artificial', 'videojuegos');