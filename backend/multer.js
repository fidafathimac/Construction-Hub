import fs from 'fs';
import multer from 'multer';
import path from 'path';

// Helper function to ensure folder exists
const ensureFolder = (folderPath) => {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
  }
};

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    let folderPath = 'uploads/';
  
    if (file.fieldname === 'clientImage') {
      folderPath = 'uploads/clients/';
    } else if (file.fieldname === 'staffImage') {
      folderPath = 'uploads/staff/';
    } else if (file.fieldname === 'projectImage') {
      folderPath = 'uploads/projects/';
    } else if (file.fieldname === 'monthlyReport') {
      folderPath = 'uploads/monthlyReports/';
    }else if (file.fieldname === 'minutes') {
      folderPath = 'uploads/minutes/';
    }
     else if (
      file.fieldname === 'exteriorDesign' ||
      file.fieldname === 'interiorDesign'
    ) {
      folderPath = 'uploads/designs/';
    }
  
    ensureFolder(folderPath);
    cb(null, folderPath);
  },
  
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  }
});

// Create the upload instance
export const upload = multer({ storage: storage });

// Example usage:
// upload.single('clientImage')
// upload.single('staffImage')
// upload.single('projectImage')