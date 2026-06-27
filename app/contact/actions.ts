'use server';

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/**
 * Point d'extension de l'envoi du formulaire de contact.
 *
 * La maquette n'envoie rien : cette Server Action accuse simplement réception.
 * Brancher ici l'envoi réel (email via Resend/SMTP, enregistrement en base,
 * notification…). Renvoyer `{ ok: false }` pour signaler un échec au client.
 */
export async function submitContactForm(payload: ContactPayload): Promise<{ ok: boolean }> {
  // TODO: implémenter l'envoi réel.
  void payload;
  return { ok: true };
}
