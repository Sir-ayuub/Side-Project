import jwt from 'jsonwebtoken'

export const generateToke = (userId) => {
    return jwt.sign({id: userId}, process.env.JWT_SECRET,{expiresIn: '7d'})
}