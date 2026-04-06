const SPECIALTY_ICONS: Record<string, string> = {
  'cardiologia': '❤️',
  'pediatria': '👶',
  'ortopedia': '🦴',
  'dermatologia': '🩺',
  'neurologia': '🧠',
  'ginecologia': '🌸',
  'oftalmologia': '👁️',
  'psiquiatria': '💙',
  'endocrinologia': '⚗️',
  'clínica geral': '🏥',
  'gastroenterologia': '🔬',
  'urologia': '💊',
  'reumatologia': '💎',
  'pneumologia': '💨',
  'oncologia': '🎗️',
  'geriatria': '🌿',
  'nutrologia': '🥗',
  'neonatologia': '🍼',
  'ecocardiografia': '📡',
  'hemodinâmica': '🔬',
  'cardiologia intervencionista': '🔬',
  'medicina preventiva': '🛡️',
  'arritmologia': '💓',
};

export function getSpecialtyIcon(name: string): string {
  return SPECIALTY_ICONS[name.toLowerCase()] ?? '🩻';
}
