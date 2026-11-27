import express from "express"
import { getGoogleConnestUrl, handleGoogleCallback } from "../controller/intregrationController.js"
import auth from '../middleware/auth.js'

const router = express.Router();

router.get('/google/connect',auth , getGoogleConnestUrl)
router.get('/google/callback',auth , handleGoogleCallback)

export default router