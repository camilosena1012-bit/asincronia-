const URL = 'https://api.coingecko.com/api/v3/simple/price';

const formatoUSD = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

const formatoCOP = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

const obtenerPreciosCripto = async () => {
  try {
    const params = new URLSearchParams({
      ids: 'bitcoin,ethereum',
      vs_currencies: 'usd,cop',
      include_24hr_change: 'true',
    });

    const respuesta = await fetch(`${URL}?${params.toString()}`);

    if (!respuesta.ok) {
      throw new Error(`Error HTTP ${respuesta.status}: ${respuesta.statusText}`);
    }

    const datos = await respuesta.json();

    const btc = datos.bitcoin;
    const eth = datos.ethereum;

    console.log('Bitcoin (BTC) ');
    console.log(`USD: ${formatoUSD.format(btc.usd)}`);
    console.log(`COP: ${formatoCOP.format(btc.cop)}`);
    console.log(`Cambio 24h: ${btc.usd_24h_change.toFixed(2)}%`);

    console.log('\n Ethereum (ETH) ');
    console.log(`USD: ${formatoUSD.format(eth.usd)}`);
    console.log(`COP: ${formatoCOP.format(eth.cop)}`);
    console.log(`Cambio 24h: ${eth.usd_24h_change.toFixed(2)}%`);

    console.log('\nComparación 24 horas');
    if (btc.usd_24h_change > eth.usd_24h_change) {
      console.log(`Bitcoin subió más en 24h (${btc.usd_24h_change.toFixed(2)}% vs ${eth.usd_24h_change.toFixed(2)}%).`);
    } else if (eth.usd_24h_change > btc.usd_24h_change) {
      console.log(`Ethereum subió más en 24h (${eth.usd_24h_change.toFixed(2)}% vs ${btc.usd_24h_change.toFixed(2)}%).`);
    } else {
      console.log(`Ambos tuvieron el mismo cambio en 24h (${btc.usd_24h_change.toFixed(2)}%).`);
    }
  } catch (error) {
    console.error('Error al consultar CoinGecko:', error.message);
  }
};

obtenerPreciosCripto();