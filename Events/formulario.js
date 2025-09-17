// BOT DESENVOLVIDO POR tzn
const Discord = require('discord.js');
const client = require('../index'); // seu client exportado no index
const { QuickDB } = require('quick.db');
const db = new QuickDB();

// CONFIGURAÇÕES (substitua IDs pelos do seu servidor)
const STAFF_ROLE_ID = "1417020548851957781"; // cargo que pode aprovar/reprovar
const APPROVED_ROLE_ID = "1406642728191791255"; // cargo que o aprovado recebe

/**
 * Helpers
 */
const truncate = (text, max = 1000) => {
  if (!text && text !== '') return 'Não informado.';
  const str = String(text);
  if (str.length <= max) return str;
  return str.slice(0, max - 3) + '...';
};

/**
 * Modais
 */
const makeModal1 = () => {
  const modal = new Discord.ModalBuilder()
    .setCustomId('formulario_1')
    .setTitle('Formulário STAFF (1/3)');

  const q1 = new Discord.TextInputBuilder()
    .setCustomId('nome_completo')
    .setLabel('Nome completo')
    .setPlaceholder('Ex: João Victor Almeida')
    .setStyle(Discord.TextInputStyle.Short)
    .setRequired(true);

  const q2 = new Discord.TextInputBuilder()
    .setCustomId('idade')
    .setLabel('Idade')
    .setPlaceholder('Ex: 19 anos')
    .setStyle(Discord.TextInputStyle.Short)
    .setRequired(true);

  const q3 = new Discord.TextInputBuilder()
    .setCustomId('id_cidade')
    .setLabel('ID na cidade')
    .setPlaceholder('Ex: ID 182')
    .setStyle(Discord.TextInputStyle.Short)
    .setRequired(true);

  const q4 = new Discord.TextInputBuilder()
    .setCustomId('tempo_rp')
    .setLabel('Tempo no RP')
    .setPlaceholder('Há quanto tempo você participa de servidores de Roleplay?')
    .setStyle(Discord.TextInputStyle.Short)
    .setRequired(true);

  modal.addComponents(
    new Discord.ActionRowBuilder().addComponents(q1),
    new Discord.ActionRowBuilder().addComponents(q2),
    new Discord.ActionRowBuilder().addComponents(q3),
    new Discord.ActionRowBuilder().addComponents(q4)
  );

  return modal;
};

const makeModal2 = () => {
  const modal = new Discord.ModalBuilder()
    .setCustomId('formulario_2')
    .setTitle('Formulário STAFF (2/3)');

  const q5 = new Discord.TextInputBuilder()
    .setCustomId('leu_regras')
    .setLabel('Leu regras da cidade?')
    .setPlaceholder('Você leu e concorda com as regras da cidade?')
    .setStyle(Discord.TextInputStyle.Short)
    .setRequired(true);

  const q6 = new Discord.TextInputBuilder()
    .setCustomId('ex_anti_rp')
    .setLabel('Exemplo de Anti-RP')
    .setPlaceholder('Cite um exemplo prático e detalhado de Anti-RP')
    .setStyle(Discord.TextInputStyle.Paragraph)
    .setRequired(true);

  const q7 = new Discord.TextInputBuilder()
    .setCustomId('ex_rdm')
    .setLabel('Exemplo de RDM')
    .setPlaceholder('Cite um exemplo prático e detalhado de RDM')
    .setStyle(Discord.TextInputStyle.Paragraph)
    .setRequired(true);

  const q8 = new Discord.TextInputBuilder()
    .setCustomId('ex_vdm')
    .setLabel('Exemplo de VDM')
    .setPlaceholder('Cite um exemplo prático e detalhado de VDM')
    .setStyle(Discord.TextInputStyle.Paragraph)
    .setRequired(true);

  modal.addComponents(
    new Discord.ActionRowBuilder().addComponents(q5),
    new Discord.ActionRowBuilder().addComponents(q6),
    new Discord.ActionRowBuilder().addComponents(q7),
    new Discord.ActionRowBuilder().addComponents(q8)
  );

  return modal;
};

const makeModal3 = () => {
  const modal = new Discord.ModalBuilder()
    .setCustomId('formulario_3')
    .setTitle('Formulário STAFF (3/3)');

  const q9 = new Discord.TextInputBuilder()
    .setCustomId('o_que_dark_rp')
    .setLabel('O que é Dark RP?')
    .setPlaceholder('Explique e cite pelo menos um exemplo')
    .setStyle(Discord.TextInputStyle.Paragraph)
    .setRequired(true);

  const q10 = new Discord.TextInputBuilder()
    .setCustomId('disponibilidade')
    .setLabel('Disponibilidade')
    .setPlaceholder('Qual é sua disponibilidade de horário para ser STAFF?')
    .setStyle(Discord.TextInputStyle.Short)
    .setRequired(true);

  const q11 = new Discord.TextInputBuilder()
    .setCustomId('papel_staff')
    .setLabel('Papel do STAFF')
    .setPlaceholder('Na sua opinião, qual é o papel do STAFF dentro da cidade?')
    .setStyle(Discord.TextInputStyle.Paragraph)
    .setRequired(true);

  const q12 = new Discord.TextInputBuilder()
    .setCustomId('imparcialidade')
    .setLabel('Você é imparcial?')
    .setPlaceholder('Explique o que entende por imparcialidade e como aplicaria sendo STAFF')
    .setStyle(Discord.TextInputStyle.Paragraph)
    .setRequired(true);

  modal.addComponents(
    new Discord.ActionRowBuilder().addComponents(q9),
    new Discord.ActionRowBuilder().addComponents(q10),
    new Discord.ActionRowBuilder().addComponents(q11),
    new Discord.ActionRowBuilder().addComponents(q12)
  );

  return modal;
};

/**
 * Keys temporárias por usuário+guild
 */
const tempKey = (guildId, userId) => `form_temp:${guildId}:${userId}`;

/**
 * Main interaction handler
 */
client.on('interactionCreate', async (interaction) => {
  try {
    // === BUTTONS ===
    if (interaction.isButton()) {
      // botão que abre o formulário inicialmente
      if (interaction.customId === 'formulario') {
        const canalLogs = await db.get(`canal_logs_${interaction.guild.id}`);
        if (!canalLogs || !interaction.guild.channels.cache.get(canalLogs)) {
          return interaction.reply({
            content: 'O sistema está desativado ou o canal de logs não foi configurado.',
            flags: 64,
          });
        }

        const modal1 = makeModal1();
        return interaction.showModal(modal1);
      }

      // continuar formulário 2
      if (interaction.customId === 'continuar_formulario_2') {
        const temp = await db.get(tempKey(interaction.guild.id, interaction.user.id));
        if (!temp) {
          return interaction.reply({
            content: 'Não foram encontradas respostas salvas. Inicie o formulário novamente.',
            flags: 64,
          });
        }
        const modal2 = makeModal2();
        return interaction.showModal(modal2);
      }

      // continuar formulário 3
      if (interaction.customId === 'continuar_formulario_3') {
        const temp = await db.get(tempKey(interaction.guild.id, interaction.user.id));
        if (!temp) {
          return interaction.reply({
            content: 'Não foram encontradas respostas salvas. Inicie o formulário novamente.',
            flags: 64,
          });
        }
        const modal3 = makeModal3();
        return interaction.showModal(modal3);
      }

      // === BOTÕES DE APROVAÇÃO/REPROVAÇÃO ===
      if (interaction.customId.startsWith("aprovar_") || interaction.customId.startsWith("reprovar_")) {
        const [acao, userId] = interaction.customId.split("_");

        if (!interaction.member.roles.cache.has(STAFF_ROLE_ID)) {
          return interaction.reply({ content: "❌ Você não tem permissão para aprovar/reprovar formulários.", ephemeral: true });
        }

        const guild = interaction.guild;
        const membro = await guild.members.fetch(userId).catch(() => null);

        if (!membro) {
          return interaction.reply({ content: "⚠️ Não consegui encontrar o membro.", ephemeral: true });
        }

        // Pega embed atual e row de botões
        const msgEmbed = interaction.message.embeds[0];
        const row = Discord.ActionRowBuilder.from(interaction.message.components[0]);

        // Checa se já foi aprovado ou reprovado
        if (msgEmbed.title.includes("Aprovado") || msgEmbed.title.includes("Reprovado")) {
          return interaction.reply({ content: "❌ Este formulário já foi processado.", ephemeral: true });
        }

        if (acao === "aprovar") {
          try {
            await membro.send(
              "🎉 Parabéns! Você foi **aprovado** no formulário de STAFF!\n\n📌 Próximos passos:\n- Entre em contato com a equipe para marcar sua entrevista.\n- Esteja preparado!\n\nBem-vindo à equipe 🚀"
            );
          } catch (err) {
            console.log("DM fechada do membro aprovado.");
          }

          await membro.roles.add(APPROVED_ROLE_ID).catch(() => null);

          // Atualiza embed e desativa botões
          const embed = Discord.EmbedBuilder.from(msgEmbed)
            .setColor("Green")
            .setTitle(`✅ Formulário Aprovado`);

          row.components.forEach(button => button.setDisabled(true));

          await interaction.update({ embeds: [embed], components: [row] });
        }

        if (acao === "reprovar") {
          try {
            await membro.send(
              "⚠️ Infelizmente seu formulário foi **reprovado** desta vez.\n\n😔 Mas não desanime! Você poderá tentar novamente após **72 horas**.\nContinue acompanhando o servidor e se prepare melhor para a próxima tentativa.\n\nBoa sorte da próxima vez! 🍀"
            );
          } catch (err) {
            console.log("DM fechada do membro reprovado.");
          }

          // Atualiza embed e desativa botões
          const embed = Discord.EmbedBuilder.from(msgEmbed)
            .setColor("Red")
            .setTitle(`❌ Formulário Reprovado`);

          row.components.forEach(button => button.setDisabled(true));

          await interaction.update({ embeds: [embed], components: [row] });
        }
      }

      return;
    }

    // === MODAL SUBMITS ===
    if (interaction.isModalSubmit()) {
      const key = tempKey(interaction.guild.id, interaction.user.id);
      const prev = (await db.get(key)) || {};

      // --------- PARTE 1 ---------
      if (interaction.customId === 'formulario_1') {
        const data = {
          nome: interaction.fields.getTextInputValue('nome_completo') || 'Não informado.',
          idade: interaction.fields.getTextInputValue('idade') || 'Não informado.',
          idCidade: interaction.fields.getTextInputValue('id_cidade') || 'Não informado.',
          tempoRP: interaction.fields.getTextInputValue('tempo_rp') || 'Não informado.',
        };

        await db.set(key, data);

        const btn = new Discord.ButtonBuilder()
          .setCustomId('continuar_formulario_2')
          .setLabel('📋 Continuar (2/3)')
          .setStyle(Discord.ButtonStyle.Success);

        const row = new Discord.ActionRowBuilder().addComponents(btn);

        return interaction.reply({
          content: '✅ Parte 1 recebida! Clique no botão abaixo para prosseguir.',
          components: [row],
          flags: 64,
        });
      }

      // --------- PARTE 2 ---------
      if (interaction.customId === 'formulario_2') {
        const merged = {
          ...prev,
          leuRegras: interaction.fields.getTextInputValue('leu_regras') || 'Não informado.',
          exAntiRP: interaction.fields.getTextInputValue('ex_anti_rp') || 'Não informado.',
          exRDM: interaction.fields.getTextInputValue('ex_rdm') || 'Não informado.',
          exVDM: interaction.fields.getTextInputValue('ex_vdm') || 'Não informado.',
        };

        await db.set(key, merged);

        const btn = new Discord.ButtonBuilder()
          .setCustomId('continuar_formulario_3')
          .setLabel('📋 Continuar (3/3)')
          .setStyle(Discord.ButtonStyle.Success);

        const row = new Discord.ActionRowBuilder().addComponents(btn);

        return interaction.reply({
          content: '✅ Parte 2 recebida! Clique no botão abaixo para finalizar.',
          components: [row],
          flags: 64,
        });
      }

      // --------- PARTE 3 ---------
      if (interaction.customId === 'formulario_3') {
        const finalData = {
          ...prev,
          oQueDarkRP: interaction.fields.getTextInputValue('o_que_dark_rp') || 'Não informado.',
          disponibilidade: interaction.fields.getTextInputValue('disponibilidade') || 'Não informado.',
          papelStaff: interaction.fields.getTextInputValue('papel_staff') || 'Não informado.',
          imparcialidade: interaction.fields.getTextInputValue('imparcialidade') || 'Não informado.',
        };

        const canalLogs = await db.get(`canal_logs_${interaction.guild.id}`);
        const logChannel = canalLogs ? interaction.guild.channels.cache.get(canalLogs) : null;
        if (!logChannel) {
          await db.delete(key).catch(() => {});
          return interaction.reply({
            content: 'Erro: canal de logs não encontrado. Contate a equipe.',
            flags: 64,
          });
        }

        const embed = new Discord.EmbedBuilder()
          .setTitle('📥 Formulário STAFF — Recebido')
          .setColor('#303136')
          .setDescription(`${interaction.user} \`(${interaction.user.id})\``)
          .setTimestamp();

        embed.addFields(
          { name: '🪪 Nome completo', value: `\`\`\`${truncate(finalData.nome)}\`\`\``, inline: true },
          { name: '🎂 Idade', value: `\`\`\`${truncate(finalData.idade)}\`\`\``, inline: true },
          { name: '🏷️ ID na cidade', value: `\`\`\`${truncate(finalData.idCidade)}\`\`\``, inline: true },
          { name: '⏳ Tempo no RP', value: `\`\`\`${truncate(finalData.tempoRP)}\`\`\``, inline: false },
          { name: '📜 Leu as regras?', value: `\`\`\`${truncate(finalData.leuRegras)}\`\`\``, inline: false },
          { name: '🚫 Exemplo de Anti-RP', value: `\`\`\`${truncate(finalData.exAntiRP)}\`\`\``, inline: false },
          { name: '🔫 Exemplo de RDM', value: `\`\`\`${truncate(finalData.exRDM)}\`\`\``, inline: false },
          { name: '🚗 Exemplo de VDM', value: `\`\`\`${truncate(finalData.exVDM)}\`\`\``, inline: false },
          { name: '🌑 O que é Dark RP?', value: `\`\`\`${truncate(finalData.oQueDarkRP)}\`\`\``, inline: false },
          { name: '📅 Disponibilidade', value: `\`\`\`${truncate(finalData.disponibilidade)}\`\`\``, inline: false },
          { name: '⚖️ Papel do STAFF', value: `\`\`\`${truncate(finalData.papelStaff)}\`\`\``, inline: false },
          { name: '🤝 Imparcialidade', value: `\`\`\`${truncate(finalData.imparcialidade)}\`\`\``, inline: false }
        );

        const aprovarBtn = new Discord.ButtonBuilder()
          .setCustomId(`aprovar_${interaction.user.id}`)
          .setLabel('✅ Aprovar')
          .setStyle(Discord.ButtonStyle.Success);

        const reprovarBtn = new Discord.ButtonBuilder()
          .setCustomId(`reprovar_${interaction.user.id}`)
          .setLabel('❌ Reprovar')
          .setStyle(Discord.ButtonStyle.Danger);

        await logChannel.send({ 
          embeds: [embed], 
          components: [new Discord.ActionRowBuilder().addComponents(aprovarBtn, reprovarBtn)] 
        });

        await db.delete(key).catch(() => {});

        try {
          await interaction.user.send(`✅ Olá ${interaction.user.username}! Seu formulário STAFF foi enviado com sucesso. Aguarde retorno da equipe!`);
        } catch {}

        return interaction.reply({
          content: '✅ Formulário finalizado! Suas respostas foram enviadas. Verifique seu privado 📬',
          flags: 64,
        });
      }
    }
  } catch (err) {
    console.error('Erro em formulario.js:', err);
    try {
      if (interaction && !interaction.replied) {
        await interaction.reply({
          content: 'Ocorreu um erro ao processar o formulário. Tente novamente mais tarde.',
          flags: 64,
        });
      }
    } catch {}
  }
});

/**
 * Botão inicial para iniciar o formulário
 */
client.on('clientReady', async () => {
  console.log(`${client.user.tag} online!`);

  try {
    const guild = await client.guilds.fetch('861799754967023666'); // substitua
    const channel = await guild.channels.fetch('861799754967023669'); // substitua
    if (!channel) return console.log('Canal não encontrado!');

    const btn = new Discord.ButtonBuilder()
      .setCustomId('formulario')
      .setLabel('📋 COMEÇAR FORMULÁRIO')
      .setStyle(Discord.ButtonStyle.Success);

    const row = new Discord.ActionRowBuilder().addComponents(btn);

    channel.send({
      content: 'Clique no botão abaixo para iniciar o formulário STAFF:',
      components: [row],
    });
  } catch (err) {
    console.error('Erro ao enviar botão inicial:', err);
  }
});
