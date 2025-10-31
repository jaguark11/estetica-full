
import * as functions from "firebase-functions";
import * as admin from "firebase-admin";

admin.initializeApp();

const db = admin.firestore();
const MEGA_USER_EMAIL = "kristiandavid2011@gmail.com";


interface NotificationData {
  contentId: string;
  title: string;
  excerpt: string;
  url: string;
}

export const notifyUsers = functions.https.onCall(async (data: NotificationData, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError("unauthenticated", "La función debe ser llamada por un usuario autenticado.");
  }

  const caller = await admin.auth().getUser(context.auth.uid);
  if (!caller.customClaims?.role) {
     throw new functions.https.HttpsError("permission-denied", "La función solo puede ser llamada por un administrador.");
  }

  const {title, excerpt, url, contentId} = data;
  if (!title || !excerpt || !url || !contentId) {
    throw new functions.https.HttpsError("invalid-argument", "Faltan datos requeridos (title, excerpt, url, contentId).");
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

      if (user.notifyBell === true) {
        const notifRef = db.collection("users").doc(user.id).collection("notifications").doc();
        notificationBatch.set(notifRef, notificationPayload);
      }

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
        errorDetails.push({uid: "mail_batch_error", error: "Error al crear lote de correos. Es probable que la extensión Trigger Email no esté instalada o configurada correctamente."});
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
 * Concede o revoca roles a un usuario.
 * Jerarquía: mega > superadmin > admin
 */
export const setUserRole = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError("unauthenticated", "La función debe ser llamada por un usuario autenticado.");
  }

  const caller = await admin.auth().getUser(context.auth.uid);
  const callerRole = caller.customClaims?.role;

  const { email, role } = data; // role puede ser 'superadmin', 'admin', o null

  if (!email) {
    throw new functions.https.HttpsError("invalid-argument", "El email es requerido.");
  }

  if (email.toLowerCase() === MEGA_USER_EMAIL) {
    throw new functions.https.HttpsError("permission-denied", "No se pueden modificar los permisos del usuario Mega.");
  }

  // Lógica de permisos
  if (callerRole === "mega") {
    // Mega puede hacer de todo (excepto modificarse a sí mismo)
  } else if (callerRole === "superadmin") {
    if (role === "superadmin" || role === "mega") {
      throw new functions.https.HttpsError("permission-denied", "Los Superadministradores no pueden crear otros Superadministradores o Mega usuarios.");
    }
    // Superadmin puede gestionar admins
  } else {
    throw new functions.https.HttpsError("permission-denied", "No tienes permisos para gestionar roles.");
  }


  try {
    const userToModify = await admin.auth().getUserByEmail(email);
    
    // Un superadmin no puede modificar a otro superadmin o a un mega
    if(callerRole === "superadmin" && (userToModify.customClaims?.role === 'superadmin' || userToModify.customClaims?.role === 'mega')) {
         throw new functions.https.HttpsError("permission-denied", "Un Superadministrador no puede modificar a otro Superadministrador o a un usuario Mega.");
    }

    await admin.auth().setCustomUserClaims(userToModify.uid, { role: role });
    
    const roleName = role ? `"${role}"` : "ninguno (usuario estándar)";
    return { message: `Rol de ${email} establecido a ${roleName}.` };

  } catch (error: any) {
    console.error("Error al establecer rol de usuario:", error);
    if (error.code === 'auth/user-not-found') {
      throw new functions.httpshttps.HttpsError("not-found", `No se encontró ningún usuario con el correo ${email}.`);
    }
    throw new functions.https.HttpsError("internal", "Ocurrió un error interno al establecer el rol.");
  }
});
