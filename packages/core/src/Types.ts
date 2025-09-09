export interface BaseTask {
  id: string;
  icon?: string;
  done: boolean;
  priority: string;
  category: string[];
  description?: string;
}

export interface SingleDayTask extends BaseTask {
  type: 'SingleDay';
  title: string;
  dateOnly: Date;
}

export interface FixedTimeTask extends BaseTask {
  type: 'FixedTime';
  title: string;
  dateTime: Date;
  reminder?: number;
}

export interface TimeRangedTask extends BaseTask {
  type: 'TimeRanged';
  title: string;
  startsAt: Date;
  endsAt: Date;
  reputation?: number[];
}

export type Task = SingleDayTask | FixedTimeTask | TimeRangedTask;

type FilterTypes = 'all' | 'today' | 'undone' | 'highPriority' | 'singleday'

export interface FilterOptionsType {
    label: string
    value: FilterTypes
}

export type AxiosRequestResponse<T extends string> = { _tag: T; }

export interface SuccessResponse<A> extends AxiosRequestResponse<"Success"> { data: A; }

export interface FailedResponse extends AxiosRequestResponse<"Failed"> {
    message: string;
    error?: string;
};
    
export type ServerResponse<A extends any = void> = SuccessResponse<A> | FailedResponse;


export namespace SuccessResponse {
  export const is = <A>(res: ServerResponse<A>): res is SuccessResponse<A> => res._tag == "Success";
}
