const express = require('express');
const { getHomepage, getABC, getNguyenMinhToan, postCreateUser, getCreatePage
    , getUpdatePage ,postUpdateUser, postDeleteUser, postHandleRemoveUser
    } = require('../controllers/homeController');
const router = express.Router();

// Khai báo route
router.get('/',getHomepage);

router.get('/abc', getABC);

router.get('/NguyenMinhToan', getNguyenMinhToan);

router.get('/create', getCreatePage);
router.get('/update/:id', getUpdatePage);

router.post('/create-user', postCreateUser);
router.post('/update-user', postUpdateUser);
router.post('/delete-user/:id', postDeleteUser);
router.post('/delete-user', postHandleRemoveUser);

module.exports = router;//export default (FE) 