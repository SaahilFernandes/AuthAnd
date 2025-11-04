// routes/protected.routes.js
const express = require('express');
const router = express.Router();
const authorize = require('../middlewares/auth.middleware');

// Route 1: /users/delete/:id -> only 'admin' can access
router.delete('/users/delete/:id', authorize(['admin']), (req, res) => {
    // The authorize middleware has already confirmed the user is an admin.
    // req.user contains the authenticated admin's details.
    res.status(200).json({ 
        message: `Admin ${req.user.email} successfully deleted user with id ${req.params.id}.` 
    });
});

// Route 2: /vehicles/add -> only 'owner' can access
router.post('/vehicles/add', authorize(['owner']), (req, res) => {
    // The authorize middleware has confirmed the user is an owner.
    res.status(201).json({
        message: `Vehicle added successfully by owner ${req.user.email}.`
    });
});

// Example route for multiple roles
router.get('/dashboard', authorize(['admin', 'owner']), (req, res) => {
    res.status(200).json({
        message: `Welcome to the dashboard, ${req.user.role} ${req.user.email}!`
    });
});


module.exports = router;