const usermodel = require("../model/usermodel")

module.exports = {
    // get user/all --> get all user
    // getAllUser --> async (req, res) => {}
    getAllUser: async (req, res) => {
        try {
            const allUsers = await usermodel.find().exec();
            if (!allUsers) {
                const response = {
                    status: "Clientda xatolik bor qara yaqxshilab",
                    message: "Hamma userlada xato bor qara eee",
                    data: allUsers
                }
                return res.status(404).json(response);
            }

            const response = {
                status: "Yaxshi atlet",
                data: allUsers
            }

            res.status(200).json(response);

        } catch (error) {
            const response = {
                status: "serverda error kormovossanmi?",
                message: error.message
            }
           return res.status(500).json(response);
        }
    },

    // get user/one/:id --> get one user
    // getOneUser --> async (req, res) => {}
    getOneUser: async (req, res) => {
        try {
            const oneUser = await usermodel.findById(req.params.id).exec();
            if (!oneUser) {
                const response = {
                    status: "Clientda xatolik bor qara yaqxshilab",
                    message: "Hamma userlada xato bor qara eee",
                    data: oneUser
                }
               return res.status(404).json(response);
            }

            res.status(200).json(oneUser);

        } catch (error) {
            const response = {
                status: "serverda error kormovossanmi?",
                message: error.message
            }
          return  res.status(500).json(response);
        }
    },

    // POST user/one --> create one user
    // createOneUser --> async (req, res) => {}
    createOneUser: async (req, res) => {
        try {
            const newUser = new usermodel(req.body);
            const createdUser = await newUser.save();
         return   res.status(201).json(createdUser);

        } catch (error) {
            const response = {
                status: "serverda error kormovossanmi?",
                message: error.message
            }
            res.status(500).json(response);
        }
    },

    // POST user/many --> create many user
    // createManyUser --> async (req, res) => {}
    createManyUser: async (req, res) => {
        try {
            const newUsers = await usermodel.insertMany(req.body);
            res.status(201).json(newUsers);

        } catch (error) {
            const response = {
                status: "serverda error kormovossanmi?",
                message: error.message
            }
           return res.status(500).json(response);
        }
    },

    // PUT user/one/:id --> update one user
    // updateOneUser --> async (req, res) => {}
    updateOneUser: async (req, res) => {
        try {
            const updatedUser = await usermodel.findByIdAndUpdate(req.params.id, req.body, { new: true }).exec();
          return  res.status(200).json(updatedUser);

        } catch (error) {
            const response = {
                status: "serverda error kormovossanmi?",
                message: error.message
            }
            res.status(500).json(response);
        }
    },

    // DELETE user/one/:id --> delete one user
    // deleteOneUser --> async (req, res) => {}
    deleteOneUser: async (req, res) => {
        try {
            const deletedUser = await usermodel.findByIdAndDelete(req.params.id).exec();
            res.status(200).json(deletedUser);

        } catch (error) {
            const response = {
                status: "serverda error kormovossanmi?",
                message: error.message
            }
           return res.status(500).json(response);
        }
    }
}

