// Implementación de infraestructura. Los casos de uso solo conocen "enviar(...)".
class MailService {
  async enviar({ asunto, cuerpo }) {
    console.log(`[MAIL] ${asunto} - ${cuerpo}`);
  }
}
module.exports = MailService;
