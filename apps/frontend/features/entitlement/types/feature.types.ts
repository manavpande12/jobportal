export type FeatureDefinitionResponse = {
  id: string;
  featureKey: string;
  label: string;
  description: string | null;
  defaultValue: string | null;
  builtIn: boolean;
};
