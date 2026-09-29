import contact from "../models/contacts.models.js";
import mongoose from "mongoose";

export const getContacts = async (req, res) => {
  try {
    const { page = 1, limit = 2 } = req.query;

    const options = {
      page: parseInt(page),
      limit: parseInt(limit),
    };
    // const contacts = await contact.find();
    const result = await contact.paginate({}, options);

    res.render("home", {
      totalDocs: result.totalDocs,
      limit: result.limit,
      totalPages: result.totalPages,
      currentPage: result.page,
      pagingCounter: result.pagingCounter,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
      contacts : result.docs
    });
  } catch (error) {
    res.render("500", { message: error });
  }
};

export const getContact = async (req, res) => {
  var parmId = mongoose.Types.ObjectId.isValid(req.params.id);
  if (!parmId) {
    res.render("404", { message: "Invalid Id" });
  }

  try {
    const contacts = await contact.findById(req.params.id);
    if (!contact) {
      return res.render("404", { message: "Contact Not Found" });
    }
    res.render("show-contact", { contacts });
  } catch (error) {
    res.render("500", { message: error });
  }
};

export const addContactPage = (req, res) => {
  res.render("add-contact");
};

export const addContact = async (req, res) => {
  try {
    const newContact = await contact.insertOne({
      first_name: req.body.first_name,
      last_name: req.body.last_name,
      email: req.body.email,
      phone: req.body.phone,
      address: req.body.address,
    });
    res.redirect("/");
  } catch (error) {
    res.render("500", { message: error });
  }
};

export const updateContactPage = async (req, res) => {
  var parmId = mongoose.Types.ObjectId.isValid(req.params.id);
  if (!parmId) {
    res.render("404", { message: "Invalid Id" });
  }

  try {
    const contacts = await contact.findById(req.params.id);
    if (!contact) {
      return res.render("404", { message: "Contact Not Found" });
    }
    res.render("update-contact", { contacts });
  } catch (error) {
    res.render("500", { message: error });
  }
};

export const updateContact = async (req, res) => {
  try {
    await contact.findByIdAndUpdate(req.params.id, req.body);
    if (!contact) {
      return res.render("404", { message: "Contact Not Found" });
    }
    res.redirect("/");
  } catch (error) {
    res.render("500", { message: error });
  }
};

export const deleteContact = async (req, res) => {
  var parmId = mongoose.Types.ObjectId.isValid(req.params.id);
  if (!parmId) {
    res.render("404", { message: "Invalid Id" });
  }
  try {
    await contact.findByIdAndDelete(req.params.id);
    if (!contact) {
      return res.render("404", { message: "Contact Not Found" });
    }
    res.redirect("/");
  } catch (error) {
    res.render("500", { message: error });
  }
};
