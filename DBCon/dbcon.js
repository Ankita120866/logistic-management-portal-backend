const mongoose=require('mongoose')


// url=`mongodb+srv://divyabhargav0463_db_user:hRak774cN6IEUTG7@project.p4nk3vt.mongodb.net/project`

const dbcon=async()=>{
  try{
     await mongoose.connect(process.env.MONGO_URI,) 
     console.log('db connected')
    }
  catch(err){
    console.log(err.message)
    process.exit(1)
  }
}


module.exports=dbcon