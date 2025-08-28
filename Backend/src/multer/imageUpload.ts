import multer from "multer";
import path from "path";


const storage = multer.diskStorage({
  destination: (req,file,cb) => {
     cb(null, path.join(__dirname, "../uploads"));
  },
  filename: (req,file,cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname); // get file extension
    cb(null, file.fieldname + "-" + uniqueSuffix + ext);
  },
});

export const upload = multer({storage});