import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    }
    ,
    specialite : {
        type: String,
        required: true
    }
    ,
    image: {
        type: String,
        required: true
    }
    ,
    description: {
        type: String,
        required: true
    }
    ,
    experience: {
        type: Number,
        required: true
    }
})

const Doctor = mongoose.model("Doctor", doctorSchema);