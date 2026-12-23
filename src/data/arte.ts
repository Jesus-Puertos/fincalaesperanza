// Color e ícono de sello de cada tour (compartido entre el carrusel y las páginas de tour).
export const colores: Record<string, string> = {
  rio: '#35c2b4',
  musgo: '#9fd08c',
  cafe: '#ffc83d',
  barro: '#ff7a3d',
  ambar: '#ff9db8',
};

export const sellos: Record<string, { icon: string; rot: number }> = {
  boqueron: { icon: 'boat', rot: -10 },
  popocatl: { icon: 'arrow-fat-line-down', rot: 8 },
  chicomeatl: { icon: 'flashlight', rot: -4 },
  atlahuitzia: { icon: 'drop', rot: 12 },
  gachupin: { icon: 'arrow-line-down', rot: -14 },
};
