const path = require('path');
const express = require('express');

const configViewEngine = (app) => {
    console.log(">>> check __dirname: ", path.join(__dirname, '/src/views'));

    // Config template engine
    app.set('views', path.join(__dirname, '../views')); // Trỏ đúng thư mục views
    app.set('view engine', 'ejs');

    // Config static files (img/css/js)
    app.use(express.static(path.join(__dirname, '../public')));// Trỏ đúng thư mục public
}

module.exports = configViewEngine;
