import { inject, provide, type InjectionKey } from "vue";

/** FormControlLabelが、中の入力欄に渡す値 */
export interface FormControl {
  /** ラベルと結び付けるid。選択肢のグループでは使わない */
  readonly id: string | undefined;
  /** 補足とエラーのid。選択肢のグループでは、fieldsetが読み上げるので使わない */
  readonly describedby: string | undefined;
  readonly labelId: string;
  readonly name: string;
  readonly invalid: boolean;
}

const key: InjectionKey<FormControl> = Symbol("lav-form-control");

export const provideFormControl = (control: FormControl) => provide(key, control);
export const useFormControl = () => inject(key, undefined);

/** 空のものを除いて、idを空白でつなぐ */
export const joinIds = (...ids: unknown[]) => ids.filter(Boolean).join(" ") || undefined;
