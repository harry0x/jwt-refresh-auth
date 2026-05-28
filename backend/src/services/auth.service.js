const UserModel = require('../models/user.model')

const registerService = (data) => {
 try {
     const {name,email, password } = data
     if (!email || !password) throw new Error("all fields are required");

     let isExisted = await UserModel.findOne({
      email,
    });

    if(isExisted) throw new Error('User already exists with this email')

    // let hashPass = bcry

 } catch (error) {
     throw new Error(error)   
 }
}