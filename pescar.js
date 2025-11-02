const Database = require("easy-json-database");
const db = new Database("star_economia.json");
const { EmbedBuilder } = require("discord.js");

module.exports = {
  name: "pescar",
  description: "Vá pescar e ganhe starcoins!",
  async execute(message) {
    const user = message.author;
    const lastFish = db.get(`lastFish_${user.id}`) || 0;
    const cooldown = 1000 * 60 * 3;

    if (Date.now() - lastFish < cooldown) {
      const timeLeft = Math.ceil((cooldown - (Date.now() - lastFish)) / 1000 / 60);
      return message.reply(`⏰ Espere ${timeLeft} minutos antes de pescar novamente!`);
    }

    const peixes = [
      { nome: "🐟 Peixe Pequeno", valor: 30 },
      { nome: "🐠 Peixe Tropical", valor: 50 },
      { nome: "🐡 Baiacu", valor: 80 },
      { nome: "🦈 Tubarão", valor: 150 },
      { nome: "🐋 Baleia", valor: 200 },
      { nome: "👢 Bota Velha", valor: 5 },
      { nome: "🗑️ Lixo", valor: 1 }
    ];

    const peixePescado = peixes[Math.floor(Math.random() * peixes.length)];
    db.add(`money_${user.id}`, peixePescado.valor);
    db.set(`lastFish_${user.id}`, Date.now());

    const embed = new EmbedBuilder()
      .setTitle("🎣 Pescaria!")
      .setDescription(`Você pescou ${peixePescado.nome} e ganhou **${peixePescado.valor}** starcoins!`)
      .setColor("Aqua");

    message.reply({ embeds: [embed] });
  },
};
