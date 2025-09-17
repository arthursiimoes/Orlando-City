//BOT DESENVOLVIDO POR tzn
//BOT DESENVOLVIDO POR tzn
//BOT DESENVOLVIDO POR tzn

const fs = require("fs");

module.exports = async (client) => {
  const SlashsArray = [];

  fs.readdir(`./Comandos`, (error, folder) => {
    if (error) return console.error("Erro ao ler a pasta Comandos:", error);

    folder.forEach(subfolder => {
      fs.readdir(`./Comandos/${subfolder}/`, (error, files) => {
        if (error) return console.error(`Erro ao ler a subpasta ${subfolder}:`, error);

        files.forEach(file => {
          if (!file?.endsWith('.js')) return;
          const command = require(`../Comandos/${subfolder}/${file}`);
          if (!command?.name) return;
          client.slashCommands.set(command?.name, command);

          SlashsArray.push(command);
        });
      });
    });
  });

  // Agora usa clientReady no lugar de ready
  client.once("clientReady", async () => {
    try {
      for (const guild of client.guilds.cache.values()) {
        await guild.commands.set(SlashsArray);
        console.log(`✅ Comandos registrados em: ${guild.name} (${guild.id})`);
      }

      console.log(`${client.user.tag} online!`);
    } catch (err) {
      console.error("❌ Erro ao registrar comandos:", err);
    }
  });
};

//BOT DESENVOLVIDO POR tzn
//BOT DESENVOLVIDO POR tzn
//BOT DESENVOLVIDO POR tzn
