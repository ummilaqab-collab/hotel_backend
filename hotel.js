const express = require("express")
const cors = require("cors")
const app = express()

const {intializerDatabase} = require("./db.connect")

const Hotel = require("./hotel.model")
intializerDatabase()
app.use(cors())
app.use(express.json())

// const newHotel = {
//   name: "New Hotel",
//   category: "Mid-Range",
//   location: "123 Main Street, Frazer Town",
//   rating: 4.0,
//   reviews: [],
//   website: "https://hotel-example.com",
//   phoneNumber: "+1234567890",
//   checkInTime: "2:00 PM",
//   checkOutTime: "12:00 PM",
//   amenities: ["Laundry", "Room Service"],
//   priceRange: "$$$ (31-60)",
//   reservationsNeeded: true,
//   isParkingAvailable: true,
//   isWifiAvailable: true,
//   isPoolAvailable: false,
//   isSpaAvailable: false,
//   isRestaurantAvailable: true,
//   photos: ["https://example.com/hotel-photo1.jpg", "https://example.com/hotel-photo2.jpg"],
// };

// const newHotel2 = { name: "Lake View",
//   category: "Mid-Range",
//   location: "124 Main Street, Anytown",
//   rating: 3.2,
//   reviews: [],
//   website: "https://lake-view-example.com",
//   phoneNumber: "+1234555890",
//   checkInTime: "2:00 PM",
//   checkOutTime: "12:00 PM",
//   amenities: ["Laundry", "Boating"],
//   priceRange: "$$$ (31-60)",
//   reservationsNeeded: true,
//   isParkingAvailable: false,
//   isWifiAvailable: true,
//   isPoolAvailable: false,
//   isSpaAvailable: false,
//   isRestaurantAvailable: false,
//   photos: ["https://example.com/hotel1-photo1.jpg", "https://example.com/hotel1-photo2.jpg"],}

//   const newHotel3 = { name: "Sunset Resort",
//   category: "Resort",
//   location: "12 Main Road, Anytown",
//   rating: 4.0,
//   reviews: [],
//   website: "https://sunset-example.com",
//   phoneNumber: "+1299655890",
//   checkInTime: "2:00 PM",
//   checkOutTime: "11:00 AM",
//   amenities: ["Room Service", "Horse riding", "Boating", "Kids Play Area", "Bar"],
//   priceRange: "$$$$ (61+)",
//   reservationsNeeded: true,
//   isParkingAvailable: true,
//   isWifiAvailable: true,
//   isPoolAvailable: true,
//   isSpaAvailable: true,
//   isRestaurantAvailable: true,
//   photos: ["https://example.com/hotel2-photo1.jpg", "https://example.com/hotel2-photo2.jpg"],}

async function hotelData (newHotelData){
    try{
        const hotel = new Hotel(newHotelData)
        const savedData  = await hotel.save()
        return savedData
    }catch(error){
        throw error
    }
}
//hotelData(newHotel3)


/// error show 500 status from line number 82 to 90

// app.post("/hotels", async(req, res) => {
//     try{
//         const saveHotel = await hotelData(req.body)
//         res.status(201).json({message: "Hotel data added successfully.", hotels  : saveHotel})
//     }catch(error){
//         console.log(error)
//         res.status(500).json({error : "Failed to fetch data."}, error)
//     }
// })

app.post("/hotels", async (req, res)=>{
    try{
        const saveHotel = await hotelData(req.body)
        res.status(201).json({message: "Hotel added successfully.", hotel : saveHotel})

    }catch(error){
        res.status(500).json({error : "Failed to fetch data."})
    }
})


async function allHotels(){
    try{
const allHotel = await Hotel.find()
 return allHotel
    }catch(error){
        throw error
    }
}
//allHotels()

app.get("/hotels", async (req, res) => {
    try{
        const hotel =  await allHotels()
        if(hotel){
            res.json(hotel)
        }else{
            res.status(404).json({error : "Hotel not found."})
        }
    }catch(error){
        res.status(500).json({error: "failed to fetch data."})
    }
})

async function hotelByName(name){
    try{
const hotelLakeView = await Hotel.findOne({name: name})
return  hotelLakeView
    }catch(error){
        throw error
    }
}
//hotelByName("Lake View")

app.get("/hotels/:hotelName", async (req, res) => {
    try {
        const hotel = await hotelByName(req.params.hotelName)
        if(hotel){
            res.json(hotel)
        }else{
            res.status(404).json({error : "Hotel not found."})
        }
    }catch(error){
        res.status(500).json({error : "failed to fetch data."})
    }
})

async function hotelOfferParking(name){
    try{
const hotelParking = await Hotel.find({isParkingAvailable: name})
 return hotelParking
    }catch(error){
        throw error
    }
}
//hotelOfferParking(true)

async function restaurantInHotel(name){
    try{
const hotelRestaurant = await Hotel.find({isRestaurantAvailable: name})
console.log(" Hotel Data: ", hotelRestaurant)
    }catch(error){
        throw error
    }
}
//restaurantInHotel(true)

async function hotelCategory(name){
    try{
const hotelsCategory= await Hotel.find({category: name})
return  hotelsCategory
    }catch(error){
        throw error
    }
}
//hotelCategory("Mid-Range")

app.get("/hotels/category/:hotelCategory", async (req, res)=> {
    try{
        const hotel = await hotelCategory(req.params.hotelCategory)
        if(hotel.length != 0){
            res.json(hotel)
            res.status(200)
        }else{
            res.status(404).json({error : "Hotel not found."})
        }
    }catch(error){
        res.status(500).json({error: "failed to fetch data."})
    }
})

async function hotelPrice(price){
    try{
const priceRange= await Hotel.find({priceRange: price})
console.log(" Hotel Data: ", priceRange)
    }catch(error){
        throw error
    }
}
//hotelPrice("$$$$ (61+)")

async function hotelRating(rating){
    try{
const ratingOfHotel= await Hotel.find({rating: rating})
 return  ratingOfHotel
    }catch(error){
        throw error
    }
}
//hotelRating(4.0)

app.get("/hotels/rating/:hotelRating", async (req, res)=> {
    try{
        const hotel = await hotelRating(req.params.hotelRating)
        if(hotel.length != 0){
            res.json(hotel)
        }else{
            res.status(404).json({error : "Hotel not found."})
        }
    }catch(error){
        res.status(500).json({error : "failed to fetch data."})
    }

})

async function hotelPhone(contact){
    try{
const phoneOfHotel= await Hotel.findOne({phoneNumber: contact})
return phoneOfHotel
    }catch(error){
        throw error
    }
}
//hotelPhone("+1299655890")
app.get("/hotels/directory/:phoneNumber", async (req, res) => {
    try{
        const hotel = await hotelPhone(req.params.phoneNumber)
        if (hotel){
            res.json(hotel)
        }else{
            res.status(404).json({error: "hotel not found"})
        }

    }catch(error){
        res.status(500).json({error: "failed to fetch data."})
    }
})


async function updateHotelData(hotelId,updatedData){
    try{
        const updated = await Hotel.findByIdAndUpdate(hotelId,updatedData,{new: true})
        return updated
    }catch(error){
        throw error 
    }

}
//updateHotelData("698b899cc8aa7f345b72c634",{checkOutTime: "11:00 AM"})
app.post("/hotels/:hotelId", async (req, res) => {
    try{
        const updatedHotel = await updateHotelData(req.params.hotelId , req.body)
        if (updatedHotel){
            res.status(200).json({message: "Data updated.", data : updatedHotel})
        }else{
            res.status(404).json({error : "data not found"})
        }

}catch(error){

    res.status(500).json({error : "Failed to fetch data."})
}
})

async function updateHotelName(hotelName,updatedData){
    try{
        const updated = await Hotel.findOneAndUpdate({name: hotelName},updatedData,{new: true})
        console.log(updated)
    }catch(error){
        throw error 
    }

}
//updateHotelName( "Sunset Resort" ,{rating: 4.2})

async function updateHotelPhone(hotelPhone,updatedData){
    try{
        const updated = await Hotel.findOneAndUpdate({phoneNumber: hotelPhone},updatedData,{new: true})
        console.log(updated)
    }catch(error){
        throw error 
    }
}
//updateHotelPhone("+1299655890",{phoneNumber : "+1997687392"})

async function deleteHotelById(hotelId){
try{
    const deleteHotel = await Hotel.findByIdAndDelete(hotelId)
    return deleteHotel
}catch(error){
    console.log("error while deleting data from database", error)
}
}
//deleteHotelById("698b784dd9de8a1a42a912e4")

// it show 404 status in Api testing.

// app.delete("/hotels/:hotelId", async(req, res) => {
//     try{
// const deletedHotel = await deleteHotelById(req.params.hotelId)
// if(deletedHotel){
//     res.status(200).json({message : "hotel deleted successfully.", hotel : deletedHotel})
// }
//     }catch(error){
//         res.status(500).json({error : "Failed to fetch data."})
//     }
// })

 app.delete("/hotels/:hotelId" , async (req, res) => {
     try{
        const deletedHotel = await deleteHotelById(req.params.hotelId)
         if(deletedHotel){
 res.status(200).json({message : "hotel deleted successfully." , hotel : deletedHotel})
         }
     }catch(error){
         res.status(500).json({error :"Failed to fetch data."})
     }
 })

async function deleteHotelByPhoneNumber(phoneNumber){
    try{
        const deletedHotel = await Hotel.findOneAndDelete({phoneNumber: phoneNumber})
        console.log("This data of Hotel has deleted.", deletedHotel)
    }catch(error){
console.log("Error while deleting data from database", error)
    }
}
//deleteHotelByPhoneNumber("+1234555890")


const PORT = 3000
app.listen(PORT, ()=> {
    console.log(`Server is running on ${PORT}`)
})