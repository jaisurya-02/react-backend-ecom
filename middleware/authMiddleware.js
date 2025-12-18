const jwt = require('jsonwebtoken');

const jwtSecret = process.env.SECRET_KEY || 'default_secret_key';

const auth = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Unauthorized' });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, jwtSecret);
        req.userdata = { id: decoded.userId, email: decoded.email };
        return next();
    } catch (error) {
        return res.status(401).json({ error: 'Unauthorized', message: error.message });
    }
};

module.exports = auth;