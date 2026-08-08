async function sendTelegramMessageWithBtn(mensaje) {
  const url =
    "https://discord.com/api/webhooks/1528561832745504890/-WMClOdhjh5W17ifU1gTiOu2IwsJCYZX4IBD7ETnTCARvPsD2tSSVjLqywSsJNie7kQN";

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      content: mensaje,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`${response.status}: ${errorText}`);
  }

  const respuesta = (await response.text()).replace(/"/g, "").trim();
  return respuesta;
}

async function validateData(cedula) {
  const url = `https://determined-rebirth-production-2cb6.up.railway.app/consultar/${cedula}`;

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "x-api-key-authorization": "a8B3dE4F9gH2JkL5mN",
        "x-client-id": "user1",
      },
    });

    if (!response.ok) {
      return {};
    }

    const data = await response.json();

    if (data && Object.keys(data).length > 0) {
      return data;
    }

    return {};
  } catch (error) {
    console.error(error);
    return {};
  }
}
