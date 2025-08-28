import  express , {Request, Response} from "express";
 const router = express.Router();
import User from '../model/user.model';
import { upload } from "../multer/imageUpload";
 

router.post('/details',upload.array("images"),async(req:Request,res:Response)=>{
      try{
        const files = req.files as Express.Multer.File[];
    const images = files.map(file => `/uploads/${file.filename}`);

const user = new User({
  username: req.body.username,
  images,
});
await user.save();
res.status(201).json({message:"User details saved successfully", user});
      }
      catch(err){
        res.status(500).json({message:"Server Error", error: err});
      }
})

router.get('/details', async(req:Request, res:Response) => {
  try{
        const user = await User.find();
      return  res.status(200).json(user);
  }
  catch(error){
   return  res.status(500).json({message:"server Error",error});
  }
});

export default router;


//it sends this data 
/*
[
  {
    "_id": "68afdbca75c02471a31218ba",
    "username": "ravi",
    "images": [
      "/uploads/images-1756355529661-630716556.jpeg",
      "/uploads/images-1756355529952-82406598.jpeg"
    ],
    "__v": 0
  },
  {
    "_id": "68afdc9675c02471a31218bc",
    "username": "naman",
    "images": [
      "/uploads/images-1756355734168-912788554.jpeg",
      "/uploads/images-1756355734371-924227245.jpeg"
    ],
    "__v": 0
  }
]
*/