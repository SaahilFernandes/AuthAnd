// middlewares/auth.middleware.js
const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

// This is a higher-order function that returns the actual middleware.
// It takes an array of allowed roles as an argument.
const authorize = (allowedRoles) => {
    return async (req, res, next) => {
        let token;
        
        // 1. Check for the token in the Authorization header
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return res.status(401).json({ message: 'Not authorized, no token provided' });
        }

        try {
            // 2. Verify the token (this also checks for expiration)
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            
            // 3. Attach the user to the request object
            req.user = await User.findById(decoded.id).select('-password');
            if(!req.user) {
                return res.status(401).json({ message: 'User not found' });
            }

            // 4. Enforce Role-Based Access Control (RBAC)
            if (!allowedRoles.includes(req.user.role)) {
                return res.status(403).json({ message: `Forbidden: Your role (${req.user.role}) is not allowed to access this resource` });
            }

            // 5. Grant access
            next();

        } catch (error) {
            // This will catch invalid tokens and expired tokens
            return res.status(401).json({ message: 'Not authorized, token failed', error: error.message });
        }
    };
};

module.exports = authorize;