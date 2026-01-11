import { Router } from "express";
import * as User from '../Countrollers/authCountroller.js'
import * as Product from '../Countrollers/productCountroller.js'

const router=Router()

router.route('/register').post(User.userRegister)
router.route('/userLogin').post(User.userLogin)


router.route('/addProduct').post(Product.createProduct)
router.route('/getProduct').get(Product.getProducts)
router.route('/getProductId/:id').get(Product.getProductById)
router.route('/updateProduct/:id').put(Product.updateProduct)
router.route('/deleteProduct/:id').delete(Product.deleteProduct)

export default router