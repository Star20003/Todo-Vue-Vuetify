import { reactive } from "vue";

export class RemoteData<A> {
    status: "Loading" | "Fetched" | "Failed" =  "Loading";
    action: () => Promise<A>;
    data?: A;
    error?: string;

    private constructor(action: () => Promise<A>) {
        this.status = "Loading";
        this.action = action;
    }

    run() {
        this.action()
            .then((data) => {
                this.data = data
                this.status = "Fetched"
            })
            .catch((err) => {
                this.status = "Failed"
                this.error = err?.message ?? "خطا در دریافت دیتا"
            })
    }

    static mk<A>(action: () => Promise<A>) {
        const res = reactive(new RemoteData(action))
        res.run()
        return res
    }
}