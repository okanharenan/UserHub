const userService = require('../services/userServices')

async function listUsers(req, res){
    try{
        const users = await userServices.getUsers()
        res.json(users)
    } catch (error){
        res.status(500).json({
            erro: 'Erro ao buscar usuário'
        })
    }
}

module.exports = {listUsers}