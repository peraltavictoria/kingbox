export const formatearPrecio = (monto: number): string =>
  `$ ${Math.round(monto)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
