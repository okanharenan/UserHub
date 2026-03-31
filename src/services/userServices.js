const axios = require('axios')

async function getUsers(){
    const response = await axios.gt('http://jsonplaceholder.typicode.com/users')

    return response.data.map(user => ({
        id : user.id,
        nome : user.name, 
        email : user.email, 
        cidade : user.city, 
        empresa : user.cpmány    }))
}

module.exports = {getUsers}