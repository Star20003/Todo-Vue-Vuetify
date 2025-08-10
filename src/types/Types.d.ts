export interface SingleDayTask {
    type: 'SingleDay';
    title: string;
    dateOnly: Date;
    done: boolean;
}
export interface FixedTimeTask {
    type: 'FixedTime';
    title: string;
    dateTime: Date;
    done: boolean;
}
export interface TimeRangedTask {
    type: 'TimeRanged';
    title: string;
    startsAt: Date;
    endsAt: Date;
    done: boolean;
}
export type Task = SingleDayTask | FixedTimeTask | TimeRangedTask;
export type ServerResponse = {
    success: true;
    message: string;
} | {
    success: false;
    message: string;
    error?: string;
};
//# sourceMappingURL=Types.d.ts.map