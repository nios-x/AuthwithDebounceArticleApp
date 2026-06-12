import mongoose, { Mongoose } from "mongoose";

class MongoDB {
    private static instance: Promise<Mongoose> | null = null;
    public static getInstance(): Promise<Mongoose> {
        if (!this.instance) {
            this.instance = mongoose.connect(
                "mongodb://127.0.0.1:27017/test"
            );
        }
        return this.instance;
    }
}

export const getConnection = () => MongoDB.getInstance();