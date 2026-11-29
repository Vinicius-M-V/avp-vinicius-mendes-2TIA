export default function autenticar(req, res, next) {
    const authHeader = req.headers.authorization;
    const tokenSecret = process.env.TOKEN_SECRETO;

    if (!tokenSecret) {
        return res.status(500).json({ message: "Token compartilhado não configurado no servidor" });
    }

    if (authHeader !== `Bearer ${tokenSecret}`) {
        return res.status(401).json({ message: "Acesso não autorizado" });
    }

    return next();
}
