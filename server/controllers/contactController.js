import Contact from "../models/ContactModel.js";

export const saveContact = async (req, res) => {
    await Contact.create(req.body);
    res.json({ success: true });
};
