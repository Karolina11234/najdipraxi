export type Offer = {
  id: number; title: string; company: string; field: string; location: string;
  kind: "Praxe" | "Stáž" | "Brigáda"; remote: boolean; paid: boolean; description: string;
};
export const offers: Offer[] = [
  { id: 1, title: "Ukázková odborná praxe – marketing", company: "Demo společnost A", field: "Marketing", location: "Praha", kind: "Praxe", remote: false, paid: false, description: "Demonstrační záznam pro ukázku webu. Nahraď skutečnou ověřenou příležitostí." },
  { id: 2, title: "Ukázková stáž – IT podpora", company: "Demo společnost B", field: "IT", location: "Brno", kind: "Stáž", remote: true, paid: true, description: "Demonstrační záznam pro ukázku webu. Nahraď skutečnou ověřenou příležitostí." },
  { id: 3, title: "Ukázková praxe – administrativa", company: "Demo organizace C", field: "Administrativa", location: "Ostrava", kind: "Praxe", remote: false, paid: false, description: "Demonstrační záznam pro ukázku webu. Nahraď skutečnou ověřenou příležitostí." },
  { id: 4, title: "Ukázková brigáda – zákaznická péče", company: "Demo firma D", field: "Zákaznická péče", location: "Praha", kind: "Brigáda", remote: true, paid: true, description: "Demonstrační záznam pro ukázku webu. Nahraď skutečnou ověřenou příležitostí." }
];
