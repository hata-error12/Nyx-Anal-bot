const { ActivityType } = require("discord.js");
const figlet = require("figlet");
const chalk = require("chalk");
const gradient = require("gradient-string");
const config = require("../../config");

module.exports = {
  name: "ready",
  once: true,
  execute(client) {

    console.log("\n\n");

    const botName = client.user.username.toUpperCase();

    figlet(botName, {
      font: "ANSI Shadow",
      horizontalLayout: "fitted"
    }, (err, data) => {
      if (err) {
        console.log("ASCII başlık oluşturulamadı!");
        return;
      }

      console.log(gradient.pastel.multiline(data));

      // 🎥 YAYIN YAPIYOR (SADE)
      client.user.setActivity("Shınketsu Bot's", {
        type: ActivityType.Streaming,
        url: "https://www.twitch.tv/shnketsu_"
      });

      client.user.setStatus("online");

      console.log(`🎮 | ${client.user.tag} başarıyla giriş yaptı!`);
    });
  },
};
