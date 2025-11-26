const defaultModal = require("../../models/default")



exports.create = async (request, response) =>  {

    const saveData = {
        name   : request.body.name, 
        status : request.body.status,
        order  : request.body.order,
    }

    await defaultModal(saveData).save()
    .then((result) => {

          const data = {
            _status : true,
            _message : 'data saved successfully !!',
            _data : result
        }

        response.send(data)
        
    })

    .catch(() => {

        const data = {
            _status : false,
            _message : 'something went wrong!!',
            _data : null
        }

        response.send(data)
    })

}


exports.view = () =>  {

}


exports.details = () =>  {

}


exports.update = () =>  {

}


exports.changeStatus = () =>  {

}


exports.destroy = () =>  {

}

