export interface Expectation {
  binding: string;
  inspection: string;
  args?: [];
  expected?: boolean;
}

export interface Exercise {
  name: string;
  type: string;
  description: string;
  test: string;
  default_content: string;
  layout: string;
  hint?: string | null;
  extra?: string | null;
  extra_visible: boolean
  expectations: Expectation[];
}
