const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");

const Listing= require("../models/listing.js");
const {isLoggedIn,isOwner,validateListing}=require("../middleware.js");



//index route
router.get("/",wrapAsync(async(req,res)=>{
    const allListings=await Listing.find({});
    res.render("listings/index.ejs",{allListings});
    }));

//new route
router.get("/new",isLoggedIn,(req,res)=>{
   
    res.render("listings/new.ejs");
});

//show route
router.get("/:id", wrapAsync(async(req,res)=>{
    let {id}= req.params;
    const listing= await Listing.findById(id)
    .populate({
        path: "reviews",
        populate:{
        path:"author",
    },
})
    .populate("owner");
    if(!listing){
        req.flash("error","Listing your requested does not exist");
        return res.redirect("/listings");
    }
    console.log(listing);
    res.render("listings/show.ejs",{listing});

}));

//create route
router.post("/",validateListing, isLoggedIn,wrapAsync(async (req, res,next) => {
    
    
    const newListing = new Listing(req.body.listing);
    newListing.owner=req.user._id;
    if (!newListing.image.url || newListing.image.url.trim() === "") {
    newListing.image.url = undefined;
}
    await newListing.save();
    req.flash("success","New listing created!");
    res.redirect("/listings");
       
}));

//edit route
router.get("/:id/edit",
    isLoggedIn,isOwner,
    validateListing,wrapAsync(async(req,res)=>{
    let {id}= req.params;
    const listing= await Listing.findById(id);
    if(!listing){
        req.flash("error","Listing your requested does not exist");
        return res.redirect("/listings");
    }
    res.render("listings/edit.ejs",{listing});
}));


//update
router.put("/:id",
    isLoggedIn,isOwner,
    validateListing,
    wrapAsync(async(req,res)=>{
    let {id}= req.params;
    // let listing= await Listing.findById(id);
    // if(listing.owner._id.equals(res.locals.currUser._id)){
    //     req.flash("error","You dont have permission to edit");
    //     return res.redirect(`/listings/${id}`);
    // }
    await Listing.findByIdAndUpdate(id,{...req.body.listing});
    req.flash("success","Listing Updated");
    res.redirect(`/listings/${id}`);
}));


//delete route
router.delete("/:id",isLoggedIn,isOwner,wrapAsync(async(req,res)=>{
    let {id} =req.params;
    console.log(id);
    let deletedListing= await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success","New Listing Deleted");
    res.redirect("/listings");
}));

module.exports=router;