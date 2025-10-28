const Event = require("../models/Event")
const { response } = require('express');


const getEvents = async (req, res = response) => {
    try {
        const events = await Event.find()
            .populate('user', 'name');

        return res.json({
            ok: true,
            events,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Ha habido un error al obtener los eventos, por favor intentalo de nuevo mas tarde'
        });
    }

}

const createEvent = async (req, res = response) => {
    const event = new Event(req.body);
    try {

        event.user = req.uid;

        const eventDb = await event.save();

        return res.json({
            ok: true,
            event: eventDb,
        });


    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Ha habido un error al crear el evento, por favor intentalo de nuevo mas tarde'
        });
    }

}

const updateEvent = async (req, res = response) => {
    const eventId = req.params.id;
    const { uid } = req;

    try {
        const event = await Event.findById(eventId);

        if (!event) {
            return res.status(404).json({
                ok: false,
                msg: `No se ha encontrado un evento con id ${eventId}`
            });
        }

        if (event.user.toString() !== uid) {
            return res.status(401).json({
                ok: false,
                msg: `No tiene privilegio de editar este evento`,
            });
        }

        const newEvent = {
            ...req.body,
            user: uid
        };

        // { new: true } para que devuelva el evento actualizado
        const updatedEvent = await Event.findByIdAndUpdate(eventId, newEvent, { new: true });

        return res.json({
            ok: true,
            event: updatedEvent,

        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Ha habido un error al actualizar el evento, por favor intentalo de nuevo mas tarde'
        });
    }

}

const deleteEvent = async (req, res = response) => {
    const eventId = req.params.id;
    const { uid } = req;

    try {

        const event = await Event.findById(eventId);

        if (!event) {
            return res.status(404).json({
                ok: false,
                msg: `No se ha encontrado un evento con id ${eventId}`
            });
        }

        if (event.user.toString() !== uid) {
            return res.status(401).json({
                ok: false,
                msg: `No tiene privilegio de editar este evento`,
            });
        }

        await Event.findByIdAndDelete(eventId);

        return res.json({
            ok: true,

        });
    } catch (error) {
        console.log(error);
        return res.json({
            ok: false,
            msg: 'Ha habido un error al eliminar el evento, por favor intentalo de nuevo mas tarde'
        })
    }

}


module.exports = {
    getEvents,
    createEvent,
    updateEvent,
    deleteEvent,
}