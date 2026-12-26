// Color e ícono de sello de cada tour (compartido entre el carrusel y las páginas de tour).
export const colores: Record<string, string> = {
  rio: '#35c2b4',
  musgo: '#9fd08c',
  cafe: '#ffb020',
  barro: '#ee6600',
  ambar: '#d9c36a',
};

export const sellos: Record<string, { icon: string; rot: number }> = {
  boqueron: { icon: 'boat', rot: -10 },
  popocatl: { icon: 'arrow-fat-line-down', rot: 8 },
  chicomeatl: { icon: 'flashlight', rot: -4 },
  atlahuitzia: { icon: 'drop', rot: 12 },
  gachupin: { icon: 'arrow-line-down', rot: -14 },
};
