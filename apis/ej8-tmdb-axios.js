import axios from 'axios';

const API_KEY = '6cf651c71b8a5e474196fd3a5ad36493';
const BASE_URL = 'https://api.themoviedb.org/3/search/movie';

const buscarPelicula = async (nombrePelicula) => {
  try {
    const respuesta = await axios.get(BASE_URL, {
      params: {
        api_key: API_KEY,
        query: nombrePelicula,
        language: 'es-MX',
      },
    });

    const { results } = respuesta.data;

    if (!results || results.length === 0) {
      console.log('No se encontró la película');
      return;
    }

    const pelicula = results[0];
    const anioEstreno = pelicula.release_date
      ? pelicula.release_date.split('-')[0]
      : 'Sin fecha';
    const sinopsis = pelicula.overview || 'Sin sinopsis disponible.';

    console.log(`Título: ${pelicula.title}`);
    console.log(`Año de estreno: ${anioEstreno}`);
    console.log(`Sinopsis: ${sinopsis}`);
  } catch (error) {
    if (error.response) {
      console.error(`Error de API (${error.response.status}): ${error.response.data.status_message || error.message}`);
    } else {
      console.error(`Error de red: ${error.message}`);
    }
  }
};

buscarPelicula('El viaje de Chihiro');