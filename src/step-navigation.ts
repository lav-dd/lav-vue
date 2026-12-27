export type StepState =
  | "done"
  | "completed-1"
  | "completed-2"
  | "editing"
  | "error"
  | "skipped"
  | "reached";

export interface Step {
  heading: string;
  description?: string;
  /** 書かなければcurrentから決まる。前のステップはdone、今のステップはreached */
  state?: StepState;
  href?: string;
}
