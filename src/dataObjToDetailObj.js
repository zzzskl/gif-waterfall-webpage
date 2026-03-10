export default function dataObjToDetailObj(dataobj) {
    try {
        const {
            type,
            id,
            url,
            username,
            title,
            import_datetime,
            trending_datetime,
            images: {
                original: images_original,
                fixed_width_downsampled: images_fixed_width_downsampled,
                fixed_width_small: images_fixed_width_small,
            },
            user,
            alt_text,
        } = dataobj;

        const detailobj = {
            type,
            id,
            url,
            username,
            title,
            import_datetime,
            trending_datetime,
            images_original,
            images_fixed_width_downsampled,
            images_fixed_width_small,
            user,
            alt_text,
        };
        return detailobj;
    } catch (err) {
        console.error(err);
        throw new Error("FailedToConvertDataObj");
    }
}