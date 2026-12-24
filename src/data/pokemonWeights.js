export const POKEMON_MILESTONES = [
  { name: "Pikachu", weight: 6, icon: "⚡", desc: "¡Calentamiento de recluta!" },
  { name: "Eevee", weight: 6.5, icon: "🦊", desc: "Ligero, pero sin desertar." },
  { name: "Squirtle", weight: 9, icon: "💧", desc: "Buen ritmo en trinchera." },
  { name: "Machop", weight: 19.5, icon: "🥊", desc: "Empiezas a meter hierro." },
  { name: "Charizard", weight: 90.5, icon: "🔥", desc: "¡Ya levantas un Charizard!" },
  { name: "Machamp", weight: 130, icon: "💪", desc: "¡Cuatro brazos a la orden!" },
  { name: "Lapras", weight: 220, icon: "🌊", desc: "Carga de asalto pesada." },
  { name: "Snorlax", weight: 460, icon: "😴", desc: "¡Moviste al tanque dormido!" },
  { name: "Groudon", weight: 950, icon: "🌋", desc: "Potencia de artillería." },
  { name: "Cosmoem", weight: 999.9, icon: "✨", desc: "¡Eres un Maestro del Hierro!" }
];

export function getClosestPokemon(totalKg) {
  let matched = POKEMON_MILESTONES[0];
  for (const p of POKEMON_MILESTONES) {
    if (totalKg >= p.weight) matched = p;
  }
  return matched;
}
