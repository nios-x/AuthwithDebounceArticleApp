import mongoose from "mongoose";
export const ArticleSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    content: {
        type: String,
        required: true,
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    tags: [
        {
            type: String,
        },
    ],
    published: {
        type: Boolean,
        default: false,
    },
    publishedAt: {
        type: Date,
    },
}, {
    timestamps: true,
});
export const Article = mongoose.models.Article || mongoose.model("Article", ArticleSchema);
