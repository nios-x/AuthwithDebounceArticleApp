import jwt from "jsonwebtoken"

const JWT_SECRET = process.env.JWT_SECRET || "super-secret-key"

export const verifyToken = (req: any, res: any, next: any) => {
    // Try to get token from cookies first
    let token = req.cookies?.token
    
    if (!token) {
        const authHeader = req.headers['authorization'] || req.headers['Authorization']
        if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
            token = authHeader.slice(7)
        }
    }

    if (!token) {
        return next()
    }

    try {
        const payload = jwt.verify(token, JWT_SECRET)
        ;(req as any).user = payload
    } catch (error) {
        console.log('Invalid token:', error)
    }

    next()
}
    
