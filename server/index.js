import "dotenv/config";
import cors from 'cors';
import express from 'express';
import authTiktok from "./routes/auth.routes.js";
import syncTiktok from "./routes/sync.routes.js";
import newsletter from "./routes/newsletter.routes.js";
import contact from "./routes/contact.routes.js";
//const serverOn = require("./src/api/tiktokService");
const frontedUrl = process.env.FRONTEND_URL;
const app = express();
//dejamos que escuche el puerto que el servicio quiera o si no, el 3000
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors({
    origin: ['http://localhost:5173', frontedUrl]
}));

//ruta authenticacion
app.use("/auth/tiktok/", authTiktok /* aqui tendria que poner la ruta.routes.js */);
app.use("/api/sync/", syncTiktok);
app.use("/api/newsletter/", newsletter);
app.use("/api/contact/", contact);


//manejador de errores
app.use((error, req, res, next) => {
    return res.status(error.status || 500).json(error.message || 'Unexpected error');
});

app.listen(PORT, () => {
    console.log(`Server running in http://localhost:${PORT}`);
});
