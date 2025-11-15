// ----------- Uso Async Await -----------
const apiUsers = "https://dummyjson.com/users?limit=6";

let users = [];

const obtenerUsuarios = async () => {
  try {
    console.log({ message: "Obteneniendo usuarios..." });
    const response = await fetch(apiUsers);
    const data = await response.json();
    users.push(...data.users);
    console.log({
      exito: true,
      message: "Usuarios cargados a base de datos local...",
    });
    return users;
  } catch (error) {
    console.error({ exito: false, message: error });
  }
};

const llamadoApiUsuarios = async () => {
  await obtenerUsuarios();
  console.log(users);
};

// ---------- Uso promise -------------

const apiPokemonUrl = "https://pokeapi.co/api/v2/pokemon/";
let pokemones = [];

const apiPokemon = {
  obtenerPokemones: () => {
    console.log({ message: "Iniciando obtención de pokemones..." });

    return new Promise((resolve, reject) => {
      setTimeout(() => {
        fetch(apiPokemonUrl)
          .then((response) => {
            console.log({ message: `Respuesta recibida: ${response.status}` });
            if (!response.ok) {
              throw new Error(
                `Error ${response.status}: Error al obtener pokemones`
              );
            }
            return response.json();
          })
          .then((data) => {
            pokemones = data.results;
            console.log({
              exito: true,
              message: "Guardando pokemones en base local",
            });

            resolve(data);
          })
          .catch((error) => {
            console.log({ exito: false, message: error.message });
            reject(error);
          });
      }, 400);
    });
  },
};

// llamado
apiPokemon
  .obtenerPokemones()
  .then(() => {
    console.log(pokemones);
  })
  .catch((error) => {
    console.error(error);
  });

  
// ----------- Uso callback ---------
const digimonApiUrl = "https://digimon-api.vercel.app/api/digimon";
let digimonsArmor = [];

const apiDigimonCallback = {
  obtenerDigimones: (callback) => {
    console.log({ message: "Iniciando obtención de digimons..." });
    setTimeout(() => {
      fetch(digimonApiUrl)
        .then((response) => {
          if (!response.ok) {
            throw new Error(
              `Error ${response.status}: Error al obtener digimons`
            );
          }
          return response.json();
        })
        .then((data) => {
          digimons = data.filter((digimon) => digimon.level === "Armor");

          callback(null, data);
          console.log({
            exito: true,
            message: "digimons cargados a base local",
          });
        })
        .catch((error) => {
          callback(error, null);
        });
    }, 400);
  },
};

// llamado
apiDigimonCallback.obtenerDigimones((error, data) => {
  if (error) {
    console.log({ exito: true, message: "digimons cargados a base local" });
    return;
  }
  console.log(digimons);
});
