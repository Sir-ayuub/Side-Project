import multer from 'multer'
const Storage = multer.diskStorage({
    destination: (req,file,getFile) => getFile(null,'uploads'),
    filename: (req,file,getFile) => getFile(null,file.originalname)
})
export const upload =  multer({Storage})