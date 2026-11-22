import { sendContactEmail } from "../api/emailService.js";


export const sendContactMessage = async(req, res) => {

    try{

    const { name, email, message, consent } = req.body;

    if (!name || !name.trim()) {
    return res.status(400).json({ error: "El nombre no puede ir vacío." });
}

    if (!email) {
      return res.status(400).json({ error: "El email no puede ir vacio." });
    }
    const emailClean = email.trim().toLowerCase();
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailClean);

    if(!emailValido){
        return res.status(400).json({ error: "El formato del email no es valido." });
    }

    if (!message || message.length < 10 || message.length > 1000) {
      return res.status(400).json({ error: "El mensage no puede ir vacio y debe tener entre 10 a 1000 caracteres" });
    }

    if(consent !== true ){
        return res.status(400).json({ error: "El consentimiento se debe aceptar."})
    }

    const errorEnvio = await sendContactEmail(name, emailClean, message);
    if (errorEnvio) {
        return res
          .status(500)
          .json({ error: "Error al obtener el envio del email." });
      }

    return res.status(200).json({ message: "El mensaje se ha enviado exitosamente!"})
    }catch(error){
        return res.status(500).json({ error: "Error al obtener el contacto" });
    }
}