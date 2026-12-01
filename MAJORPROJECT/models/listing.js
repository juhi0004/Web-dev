const mongoose= require("mongoose");
const Schema=mongoose.Schema;
const Review=require("./review.js");

const listingSchema= new Schema({
    title:{
    type: String,
    required:true,
    },
    description:String,
    image:{
         filename: {
            type: String,
            default: "listingimage"
        },
        url: {
            type: String,
            default: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=800&q=60"
        }
    },
    
    price: {
        type: Number,
        required: true,
        min: [0, "Price cannot be negative"],
    },
    location: {
        type: String,
        required: true,
        match: [/^(?=.*[A-Za-z])[A-Za-z\s,.'-]+$/, "Location cannot contain numbers"],
    },
    country: {
        type: String,
        required: true,
        match: [/^(?=.*[A-Za-z])[A-Za-z\s,.'-]+$/, "Country cannot contain numbers"],
    },
    reviews:[
        {
            type:Schema.Types.ObjectId,
            ref:"Review",
        }
    ],
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User",

    },
    geometry:{
        type:{
            type:String,
            enum:['Point'],
            required:true
        },
        coordinates:{
            type:[Number],
            required:true
        },
    },
    category:{
        type:String,
        enum:["Mountains","Arctic","Farms","Trending","Rooms","Iconic Cities","Castles","Amazing Pools","Camping","Farms"]
    }
});

listingSchema.post("findOneAndDelete",async(listing)=>{
    if(listing){
        await Review.deleteMany({_id:{$in:listing.reviews}});
    }
    
});

const Listing= mongoose.model("Listing",listingSchema);
module.exports=Listing;