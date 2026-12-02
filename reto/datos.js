const ventasBase = [
  { id: 1, idarticulo: 101, cantidad: 2, fecha: '2024-08-01' },
  { id: 2, idarticulo: 102, cantidad: 1, fecha: '2024-08-01' },
  { id: 3, idarticulo: 103, cantidad: 3, fecha: '2024-08-02' },
  { id: 4, idarticulo: 101, cantidad: 4, fecha: '2024-08-02' },
  { id: 5, idarticulo: 101, cantidad: 1, fecha: '2024-08-03' },
  { id: 6, idarticulo: 104, cantidad: 1, fecha: '2024-08-03' },
  { id: 7, idarticulo: 102, cantidad: 7, fecha: '2024-08-04' },
  { id: 8, idarticulo: 101, cantidad: 1, fecha: '2024-08-04' },
  { id: 9, idarticulo: 102, cantidad: 1, fecha: '2024-08-05' },
  { id: 10, idarticulo: 103, cantidad: 2, fecha: '2024-08-05' },
];

const articulos = [
  { idarticulo: 101, nombre: 'Artículo A' },
  { idarticulo: 102, nombre: 'Artículo B' },
  { idarticulo: 103, nombre: 'Artículo C' },
  { id: 104, nombre: 'Artículo D' },
];

const calcularTopArticulos = (listaVentas) => {
  const totalesPorArticulo = listaVentas.reduce((acumulador, venta) => {
    acumulador[venta.idarticulo] = (acumulador[venta.idarticulo] || 0) + venta.cantidad;
    return acumulador;
  }, {});

  return Object.entries(totalesPorArticulo)
    .map(([idarticulo, totalUnidades]) => ({
      idarticulo: Number(idarticulo),
      totalUnidades,
    }))
    .filter((item) => item.totalUnidades > 3)
    .sort((a, b) => b.totalUnidades - a.totalUnidades);
};