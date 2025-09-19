const User = require ('../Model/UserModel');


//  Insert data in User table
const create = async (req, res ) => {
    try{
        const result = await User.create(req.body);
        res.status(201).json(result);
       console.log("User table create sucessfully");
    } catch (err) {
        res.status(500).json({err});
    }
};

// Access User data
const findall = async (req, res) => {
    try{
        const result = await User.findAll();
        res.status(200).json(result);
    } catch (err) {
        res.status(500).json(err);
    }
};

module.exports = {create, findall};
