const Joi=require("joi");

const textOnlyPattern = /^(?=.*[A-Za-z])[A-Za-z\s,.'-]+$/;

module.exports.listingSchema=Joi.object({
    listing: Joi.object({
        title:Joi.string().required(),
        description:Joi.string().required(),
        location: Joi.string()
            .trim()
            .required()
            .pattern(textOnlyPattern)
            .messages({
                "string.pattern.base": "Location/City must contain only letters and cannot include numbers."
            }),
        country: Joi.string()
            .trim()
            .required()
            .pattern(textOnlyPattern)
            .messages({
                "string.pattern.base": "Country must contain only letters and cannot include numbers."
            }),
        price:Joi.number().required().min(0).messages({
            "number.min": "Price cannot be negative."
        }),
        image: Joi.object({
            filename: Joi.string().allow("", null),
        url: Joi.string().allow("", null)
        }).optional(),
        //mage:Joi.string().allow("",null)
    }).required(),
});

module.exports.reviewSchema= Joi.object({
    review: Joi.object({
        rating: Joi.number().required().min(1).max(5),
        comment:Joi.string().required()

    }).required()
})