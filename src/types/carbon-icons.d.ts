declare module '@carbon/icons/es/*/*.js' {
  export interface CarbonIconNode {
    elem: string;
    attrs: Record<string, string | number>;
    content?: CarbonIconNode[];
  }

  export interface CarbonIconDescriptor {
    elem: 'svg';
    attrs: Record<string, string | number>;
    content: CarbonIconNode[];
    name: string;
    size: number;
  }

  const icon: CarbonIconDescriptor;
  export default icon;
}
