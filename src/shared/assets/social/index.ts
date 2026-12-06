const icons = import.meta.glob<string>('./*.{svg,png}', { eager: true, import: 'default' });

export const socialIcon = (file: string) => icons[`./${file}`];
