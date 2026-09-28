import contact from "../models/contacts.models.js";

export const getContacts = async (req, res) => {
  const contacts = await contact.find();
  res.render("home", { contacts: contacts });
};

export const getContact = async (req, res) => {
  const contacts = await contact.findById(req.params.id);
  res.render("show-contact", { contacts });
};

export const addContactPage = (req, res) => {
  res.render("add-contact");
};

export const addContact = async (req, res) => {
  const newContact = await contact.insertOne({
    first_name: req.body.first_name,
    last_name: req.body.last_name,
    email: req.body.email,
    phone: req.body.phone,
    address: req.body.address,
  });
  res.redirect("/");
};

export const updateContactPage = async (req, res) => {
  const contacts = await contact.findById(req.params.id);
  res.render("update-contact", { contacts });
};

export const updateContact = async (req, res) => {
  await contact.findByIdAndUpdate(req.params.id, req.body);
  res.redirect("/");
};

export const deleteContact = async (req, res) => {
  await contact.findByIdAndDelete(req.params.id);
  res.redirect("/");
};
