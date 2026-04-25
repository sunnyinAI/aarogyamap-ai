export interface ScenarioQuery {
  id: string;
  label: string;
  query: string;
}

export const SCENARIO_QUERIES: ScenarioQuery[] = [
  {
    id: "oxygen-mother",
    label: "My mother needs oxygen now",
    query: "Emergency oxygen support hospital near Patna with high trust score",
  },
  {
    id: "neonatal-patna",
    label: "Neonatal emergency near Patna",
    query: "Find neonatal emergency care near Patna with ICU and oxygen support",
  },
  {
    id: "trauma-urgent",
    label: "Accident trauma care urgently",
    query: "Need trauma care facility urgently in Bihar with emergency surgery",
  },
  {
    id: "dialysis-nearby",
    label: "Dialysis support nearby",
    query: "Trusted dialysis support hospital in Delhi with high trust score",
  },
];
