//BOT DESENVOLVIDO POR tzn
//BOT DESENVOLVIDO POR tzn
//BOT DESENVOLVIDO POR tzn

const Discord = require("discord.js")
const { QuickDB } = require("quick.db")
const db = new QuickDB()

module.exports = {
  name: "formulário",
  description: "Abra o painel do formulário para os membros.",
  type: Discord.ApplicationCommandType.ChatInput,
  options: [
    {
        name: "painel",
        description: "Canal para enviar o formulário para os membros.",
        type: Discord.ApplicationCommandOptionType.Channel,
        required: true,
    },
    {
        name: "respostas",
        description: "Canal para enviar as logs dos formulários recebidos.",
        type: Discord.ApplicationCommandOptionType.Channel,
        required: true,
    }
],

  run: async (client, interaction) => {

    if (!interaction.member.permissions.has(Discord.PermissionFlagsBits.Administrator)) {
        interaction.reply({ content: `Você não possui permissão para utilizar este comando.`, ephemeral: true })
    } else {
        const canal_formulario = interaction.options.getChannel("painel")
        const canal_logs = interaction.options.getChannel("respostas")

        if (canal_formulario.type !== Discord.ChannelType.GuildText) {
            interaction.reply({ content: `O canal ${canal_formulario} não é um canal de texto.`, ephemeral: true })
        } else if (canal_logs.type !== Discord.ChannelType.GuildText) {
            interaction.reply({ content: `O canal ${canal_logs} não é um canal de texto.`, ephemeral: true })
        } else {
            await db.set(`canal_formulario_${interaction.guild.id}`, canal_formulario.id)
            await db.set(`canal_logs_${interaction.guild.id}`, canal_logs.id)

            let embed = new Discord.EmbedBuilder()
            .setColor("303136")
            .setDescription(`> Canal do Formulário: ${canal_formulario}.\n> Canal de Logs: ${canal_logs}.`)

            interaction.reply({ embeds: [embed], ephemeral: true }).then( () => {
                let embed_formulario = new Discord.EmbedBuilder()
                .setColor("303136")
                .setThumbnail(interaction.guild.iconURL({ dynamic: true }))
                .setTitle(`Formulário - ${interaction.guild.name}`)
                .setDescription(`\*\*\*REQUISITOS BÁSICOS\*\*\*\n- Conhecer as regras da cidade.\n - Disponibilidade de tempo em horário de pico.\n - Vontade de crescer na equipe.\n\n \*\*\*INFORMAÇÕES\*\*\*\n - Após o formulário, haverá uma entrevista em call.!\n - Prazo de 48 horas para seu formulário ser lido!\n\n  \*\*\*FORMULÁRIO\*\*\*\nClique no botão abaixo para iniciar o formulário!`);
                let botao = new Discord.ActionRowBuilder().addComponents(
                    new Discord.ButtonBuilder()
                    .setCustomId("formulario")
                    .setLabel("📋 COMEÇAR FORMULÁRIO")
                    .setStyle(Discord.ButtonStyle.Success)
                );

                canal_formulario.send({ embeds: [embed_formulario], components: [botao] })
            })
        } 
    }
  }
}

//BOT DESENVOLVIDO POR tzn
//BOT DESENVOLVIDO POR tzn
//BOT DESENVOLVIDO POR tzn