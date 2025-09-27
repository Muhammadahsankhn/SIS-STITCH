const multer = require('multer');
const crypto = require("crypto")
const path = require('path');


const diskStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'src/public/images/upload');
  },
  filename: function (req, file, cb) {
    crypto.randomBytes(12,function(err, name){
        if(err) return cb(err);

        const fn = name.toString("hex") + path.extname(file.originalname)
        cb(null, fn)
    })
  }
});

const upload = multer({ storage: diskStorage });


module.exports = upload;
