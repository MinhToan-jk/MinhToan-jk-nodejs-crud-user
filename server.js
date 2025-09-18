require('dotenv').config();
const express = require('express'); 
const configViewEngine = require('./src/config/ViewEngine'); // Thêm dấu "." để quay về thư mục src
const webRoutes = require('./src/routes/web'); 
const connection = require('./src/config/database');

const app = express();
const port = process.env.PORT || 8082;
const hostname = process.env.HOST_NAME;

//config req.body
app.use(express.json()) // for json
app.use(express.urlencoded({ extended: true })) // for form data

// Cấu hình view engine
configViewEngine(app);

// Khai báo route
app.use('/', webRoutes);

// test connection 

//simple query
/*connection.query(
    'SELECT * FROM Users u ',
     function(err, results, fields) {
     console.log(">>>results= ",results); // results contains rows returned by server
   }
);*/

// Lắng nghe trên cổng, bỏ hostname nếu không cần thiết
app.listen(port, hostname, () => {
    console.log(`Example app listening on port ${port}`);
});
