import  jwt from "jsonwebtoken";

export const authenticateToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    const tokenMatch = /^Bearer\s+(\S+)$/i.exec(
        authHeader ?? ""
    );

    if (!tokenMatch) {
        return res.status(401).json({
            message: "Token autentikasi tidak di temukan",
        });
    }

    if (!process.env.JWT_SECRET) {
        console.error("JWT_SECRET is not configured");

        return res.status(500).json({
            message: "Konfigurasi server belum lengkap",
        });
    }

    const token = tokenMatch[1];

    try {
        const decode = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ["HS256"] }
        );

        if (
            typeof decode === "string" ||
            typeof decode.sub !== "string" ||
            typeof decode.role !== "string" 
        ) {
            return res.status(401).json({
                message: "Token tidak valid",
            });
        }

        req.user = {
            id: decode.sub,
            role: decode.role,
        };

        next();
        
    } catch (error) {
        return res.status(401).json({
            message: "Token tidak valid atau sudah kadaluarsa",
        });
    }
}