export type AdPlan = {
  id: string;
  name: string;
  highlight?: string;
  price: number;
  cadenceLabel: string; // e.g. "/month"
  billingNote: string;
  benefits: string[];
  emphasized?: boolean;
};
