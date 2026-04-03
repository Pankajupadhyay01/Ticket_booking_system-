import { redis } from "../../config/redis";
import { Show } from "./show.model";


export const createShowService = async (data: any) => {
    const exists = await Show.findOne({
        movieName: data.movieName,
        theatreName: data.theatreName,
        showTime: new Date(data.showTime),
    });

    if (exists) {
        throw new Error("Show already exists for this time");
    }
    const show = await Show.create({
        ...data,
        showTime: new Date(data.showTime),
    });

    return show;
};

export const getShowsService = async () => {
    return Show.find({
        showTime: { $gte: new Date() }
    }).sort({ showTime: 1 });
};

export const getShowByIdService = async (id: string) => {
    const keys = await redis.keys(`seat:${id}:*`);

    const lockedSeats = keys.map((key) => key.split(":")[2]);
    const show = await Show.findOne({
        _id: id,
        showTime: { $gte: new Date() }
    }); 
    return {
        ...show?.toObject(),
        lockedSeats,
    };
};