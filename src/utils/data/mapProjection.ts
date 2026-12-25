/** Boylam/enlemi bu haritanın koordinatına çevirir (yolları üreten izdüşümle aynı). */
export const projectLonLat = (lng: number, lat: number) => ({
  x: (lng - 25.6) * 0.777146 * 66.671480,
  y: (42.15 - lat) * 66.671480,
});

export const TURKEY_VIEWBOX = { width: 1000, height: 423 };
