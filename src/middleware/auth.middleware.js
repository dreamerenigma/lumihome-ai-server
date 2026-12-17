import { firebaseAuth } from '../config/firebase.js';

export const authMiddleware = async (req, res, next) => {
  try {
    const authorizationHeader = req.headers.authorization;

    if (!authorizationHeader) {
      return res.status(401).json({success: false, message: 'Authorization token is required'});
    }

    const [scheme, idToken] = authorizationHeader.split(' ');

    if (scheme !== 'Bearer' || !idToken) {
      return res.status(401).json({success: false, message: 'Invalid authorization header format'});
    }

    const decodedToken = await firebaseAuth.verifyIdToken(idToken);

    req.user = decodedToken;
    req.userId = decodedToken.uid;

    next();
  } catch (error) {
    if (error.code === 'auth/id-token-expired' || error.code === 'auth/id-token-revoked' || error.code === 'auth/invalid-id-token' || error.code === 'auth/argument-error') {
      return res.status(401).json({success: false, message: 'Invalid or expired authentication token',});
    }

    console.error('Firebase authentication error:', {code: error.code, message: error.message});

    return res.status(500).json({success: false, message: 'Authentication service error'});
  }
};
