import { Party } from "./entities/party.ts";
import { Player } from "./entities/player.ts";
import { writeFile } from "node:fs/promises";

const player1 = new Player({
    nickname: "Briocomaster",
})

const player2 = new Player({
    nickname: "Fingo",
})

const player3 = new Player({
    nickname: "Vena",
})

const player4 = new Player({
    nickname: "Budiz",
})

const player5 = new Player({
    nickname: "Brenito",
})

const party = new Party(player5)
party.load([
    player1,
    player2,
    player3,
    player4,
])

// console.log(party.toJSON());

const outputFilePath = "party.json";
await writeFile(outputFilePath, JSON.stringify(party, null, 4), "utf8");