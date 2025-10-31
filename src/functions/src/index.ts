
import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
// import { Resend } from "resend";

admin.initializeApp();

const db = admin.firestore();
// const resend = new Resend(functions.config().resend.api_key); // Para Opción B
const SUPER_ADMIN_EMAIL = "kristiandavid2011@gmail.com";


interface NotificationData {
  contentId: string;
  title: string;
  excerpt: string;
  url: string;
}

/**
 * Cloud Function para notificar a los usuarios sobre nuevo contenido.
 * - Verifica que el llamador sea un administrador.
 * - Obtiene los usuarios que han optado por recibir notificaciones.
 * - Crea documentos en la colección `/mail` para la extensión Trigger Email.
 * - Crea notificaciones en la subcolección `notifications` de cada usuario.
 */
export const notifyUsers = functions.https.onCall(async (data: NotificationData, context) => {
  // 1. Verificación de Autenticación y Rol de Admin
  if (!context.auth) {
    throw new functions.https.HttpsError(
      "unauthenticated",
      "La función debe ser llamada por un usuario autenticado.",
    );
  }

  const callerUid = context.auth.uid;
  const callerUser = await admin.auth().getUser(callerUid);
  if (callerUser.customClaims?.admin !== true) {
    throw new functions.https.HttpsError(
      "permission-denied",
      "La función solo puede ser llamada por un administrador.",
    );
  }

  const {title, excerpt, url, contentId} = data;
  if (!title || !excerpt || !url || !contentId) {
    throw new functions.https.HttpsError(
      "invalid-argument",
      "Faltan datos requeridos (title, excerpt, url, contentId).",
    );
  }

  const notificationPayload = {
    type: "new_content",
    contentId,
    title,
    url,
    createdAt: admin.firestore.Timestamp.now(),
    read: false,
  };

  let processedUsers = 0;
  const errorDetails: {uid: string; error: string}[] = [];

  // 2. Obtener usuarios y procesar en lotes
  const usersSnapshot = await db.collection("users").get();
  const allUsers = usersSnapshot.docs.map((doc) => ({id: doc.id, ...doc.data()}));

  const userChunks = [];
  for (let i = 0; i < allUsers.length; i += 150) {
    userChunks.push(allUsers.slice(i, i + 150));
  }

  for (const chunk of userChunks) {
    const notificationBatch = db.batch();
    const mailBatch = db.batch();
    let mailBatchHasWrites = false;

    for (const user of chunk) {
      if (!user.id || !user.email) {
        continue;
      }

      // 3. Crear notificación en la campanita
      if (user.notifyBell === true) {
        const notifRef = db.collection("users").doc(user.id).collection("notifications").doc();
        notificationBatch.set(notifRef, notificationPayload);
      }

      // 4. Preparar documento para envío de correo
      if (user.notifyEmail === true) {
        const mailRef = db.collection("mail").doc();
        mailBatch.set(mailRef, {
          to: user.email,
          message: {
            subject: `✨ Novedades en KaroPaz: ${title}`,
            html: `
              <div style="font-family: Arial, sans-serif; line-height: 1.6;">
                <h2>${title}</h2>
                <p>${excerpt}</p>
                <p>
                  <a href="${url}" style="background-color: #DB2777; color: white; padding: 10px 15px; text-decoration: none; border-radius: 5px;">
                    Ver ahora
                  </a>
                </p>
                <hr>
                <p style="font-size: 0.8em; color: #777;">
                  Recibiste este correo porque te suscribiste a las novedades de KaroPaz.
                  Puedes cambiar tus preferencias en tu perfil.
                </p>
              </div>
            `,
          },
        });
        mailBatchHasWrites = true;
      }
    }

    try {
      await notificationBatch.commit();
      processedUsers += chunk.length;
    } catch (error: any) {
      console.error("Error al procesar lote de notificaciones (campanita):", error);
      errorDetails.push({uid: "notification_batch_error", error: error.message});
    }

    if (mailBatchHasWrites) {
      try {
        await mailBatch.commit();
      } catch (error: any) {
        console.error("Error al procesar lote de correos. ¿Está la extensión Trigger Email instalada y configurada?", error);
        errorDetails.push({uid: "mail_batch_error", error: error.message});
        // Este error puede ser un "internal" si la extensión no está configurada.
        // No se lanza una HttpsError para permitir que el resto del proceso finalice.
      }
    }
  }

  if (errorDetails.length > 0) {
      console.warn("Se encontraron errores durante la notificación:", errorDetails);
  }

  return {
    count: processedUsers,
    errors: errorDetails,
  };
});


/**
 * Concede permisos de administrador a un usuario por su email.
 * SOLO debe ser llamada desde un entorno seguro (ej. otra Cloud Function o script local).
 */
export const setAdminClaim = functions.https.onCall(async (data, context) => {
  // Opcional: Podrías añadir una capa de seguridad con una clave secreta si la llamas desde un cliente no autenticado.
  // if (context.auth?.token.admin !== true) { // Deshabilitado para llamadas desde terminal
  //   throw new functions.https.HttpsError(
  //     "permission-denied",
  //     "Solo los administradores pueden realizar esta acción.",
  //   );
  // }

  const { email } = data;
  if (!email) {
    throw new functions.https.HttpsError("invalid-argument", "El email es requerido.");
  }

  try {
    const user = await admin.auth().getUserByEmail(email);
    await admin.auth().setCustomUserClaims(user.uid, { admin: true });
    console.log(`Permisos de administrador concedidos a ${email}.`);
    return { message: `Permisos de administrador concedidos a ${email}.` };
  } catch (error: any) {
    console.error("Error al asignar claim de admin:", error);
    throw new functions.https.HttpsError("internal", error.message);
  }
});

/**
 * Revoca los permisos de administrador de un usuario por su email.
 * SOLO debe ser llamada desde un entorno seguro.
 */
export const revokeAdminClaim = functions.https.onCall(async (data, context) => {
    // if (context.auth?.token.admin !== true) { // Deshabilitado para llamadas desde terminal
    //   throw new functions.https.HttpsError(
    //     "permission-denied",
    //     "Solo los administradores pueden realizar esta acción.",
    //   );
    // }

  const { email } = data;
  if (!email) {
    throw new functions.https.HttpsError("invalid-argument", "El email es requerido.");
  }

  if (email.toLowerCase() === SUPER_ADMIN_EMAIL) {
    throw new functions.https.HttpsError(
      "permission-denied",
      "No se pueden revocar los permisos del superadministrador.",
    );
  }

  try {
    const user = await admin.auth().getUserByEmail(email);
    // Establece los claims a null o a un objeto vacío para removerlos.
    await admin.auth().setCustomUserClaims(user.uid, { admin: false });
    console.log(`Permisos de administrador revocados para ${email}.`);
    return { message: `Permisos de administrador revocados para ${email}.` };
  } catch (error: any) {
    console.error("Error al revocar claim de admin:", error);
    throw new functions.https.HttpsError("internal", error.message);
  }
});
