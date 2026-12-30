import { Player, PlayerErrors } from "#src/entities/player.ts";
import { describe, expect, test } from "vitest";
import { faker } from '@faker-js/faker';
import { Character } from "#src/entities/character.ts";

describe("Player", () => {
    describe("Nickname", () => {
        test("Player must have a nickname", () => {
            const nickname = "Nickname"
            const member = new Player({
                nickname
            })
            expect(member.nickname).toBe(nickname)
        })
    
        test("Nickname must not contain spaces or special characters", () => {
            const nicknameWithSpace = "multiple words"
            expect(() => {
                new Player({
                    nickname: nicknameWithSpace
                })
            }).toThrow(new PlayerErrors("Nickname must not contain spaces or special characters"))
    
            const nicknameWithSpecialChar = "/.!@#"
            expect(() => {
                new Player({
                    nickname: nicknameWithSpecialChar
                })
            }).toThrow(new PlayerErrors("Nickname must not contain spaces or special characters"))
        })
    })

    describe("Tag", () => {
        test("Player tag must have correct format", () => {
            const nickname = faker.word.noun();
            const member = new Player({
                nickname,
            })
            const tagNickname = member.tag.split("#")[0]
            const tagUniqueId = member.tag.split("#")[1]
            expect(tagNickname).toBe(nickname)
            expect(tagUniqueId).toHaveLength(6)
        })
    })

    describe("isReadyToPlay", () => {
        test("isReadyToPlay must be false when member is instantiated", () => {
            const member = new Player({
                nickname: faker.word.noun()
            })
            expect(member.isReadyToPlay).toBe(false)
        })

        test("isReadyToPlay must be correctly toggled", () => {
            const member = new Player({
                nickname: faker.word.noun()
            })
            expect(member.isReadyToPlay).toBe(false)
            member.setAsReadyToPlay()
            expect(member.isReadyToPlay).toBe(true)
            member.setAsNotReadyToPlay()
            expect(member.isReadyToPlay).toBe(false)
        })
    })

    describe("selectedCharacter", () => {
        test("player must be able to select one of his characters", () => {
            const player = new Player({
                nickname: "Player"
            })

            const char1 = new Character({
                name: faker.word.noun(),
                playerTag: player.tag
            })
            const char2 = new Character({
                name: faker.word.noun(),
                playerTag: player.tag
            })

            player.selectCharacter(char2)
            expect(player.selectedCharacter).toEqual(char2)

            player.selectCharacter(char1)
            expect(player.selectedCharacter).toEqual(char1)
        })

        test("player must be able to deselect his character", () => {
            const player = new Player({
                nickname: "Player"
            })

            const char2 = new Character({
                name: faker.word.noun(),
                playerTag: player.tag
            })

            player.selectCharacter(char2)
            expect(player.selectedCharacter).toEqual(char2)

            player.deselectCharacter()
            expect(player.selectedCharacter).toBe(null)
        })
    })
})