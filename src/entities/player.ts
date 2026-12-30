import { randomLetters } from "#src/utils/randomLetters.ts";
import type { ICharacter } from "./character.ts";

export interface IPlayer {
    tag: string;
    nickname: string;
    selectedCharacter: ICharacter | null;
    isReadyToPlay: boolean;
    selectCharacter: (character: ICharacter) => void;
    setAsReadyToPlay: () => void;
    setAsNotReadyToPlay: () => void;
}

export type PlayerDTO = {
    nickname: string;
}

export class PlayerErrors extends Error {
    constructor(message: string){
        super(message)
        Object.setPrototypeOf(this, PlayerErrors.prototype)
    }
}

export class Player {
    #nickname: string;
    #isReadyToPlay: boolean = false;
    #selectedCharacter: ICharacter | null = null;
    #tag: string;

    get isReadyToPlay(): boolean {
        return this.#isReadyToPlay;
    }

    get nickname(): string {
        return this.#nickname;
    }

    get selectedCharacter(): ICharacter | null {
        return this.#selectedCharacter;
    }

    get tag(): string {
        return this.#tag;
    }

    constructor({ nickname }: PlayerDTO){
        this.#isValidNickname(nickname);
        this.#nickname = nickname;
        this.#tag = `${nickname}#${randomLetters()}`
    }

    selectCharacter(character: ICharacter){
        this.#selectedCharacter = character;
    }

    deselectCharacter(){
        this.#selectedCharacter = null;
    }

    setAsReadyToPlay(){
        this.#isReadyToPlay = true;
    }

    setAsNotReadyToPlay(){
        this.#isReadyToPlay = false;
    }

    toJSON(){
        return {
            nickname: this.#nickname,
            isReadyToPlay: this.#isReadyToPlay,
            selectedCharacter: this.#selectedCharacter,
            tag: this.#tag,
        }
    }

    #isValidNickname(nickname: string){
        const format = /^[a-zA-Z0-9]*$/;
        if (!format.test(nickname)){
            throw new PlayerErrors("Nickname must not contain spaces or special characters")
        }
    }
}
