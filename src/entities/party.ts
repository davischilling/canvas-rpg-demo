import type { IPlayer } from "./player.ts";

type sessionStatus = 'Idle' | 'InProgress' | 'Finished'

const SESSION_STATUS = {
    idle: 'Idle',
    inProgress: 'InProgress',
    finished: 'Finished'
} as const

export interface IParty {
    members: IPlayer[];
    limitOfPlayers: number;
    sessionStatus: sessionStatus
}

export interface IPartyToJSON {
    members: IPlayer[];
    limitOfPlayers: number;
}

export class PartyErrors extends Error {
    constructor(message: string){
        super(message)
        Object.setPrototypeOf(this, PartyErrors.prototype)
    }
}

export class Party {
    #members: IPlayer[] = [];
    #limitOfPlayers: number = 6;
    #masterTag: string;
    #sessionStatus: sessionStatus = SESSION_STATUS.idle;

    get members(): IPlayer[] {
        return this.#members;
    }

    get limitOfPlayers(): number {
        return this.#limitOfPlayers;
    }

    get masterTag(): string {
        return this.#masterTag;
    }

    get sessionStatus(): string {
        return this.#sessionStatus;
    }

    constructor(master: IPlayer){
        this.#masterTag = master.tag;
        this.#members.push(master);
    }

    load(members: IPlayer[]){
        this.#members = [
            ...this.members,
            ...members
        ];
    }

    startPlaySession(){
        if (!this.#verifyPlayersReadiness()){
            throw new PartyErrors("There's one or more players not ready to start session")
        }
        this.#sessionStatus = SESSION_STATUS.inProgress;
    }

    toJSON(){
        return {
            members: this.#members,
            limitOfPlayers: this.#limitOfPlayers,
            masterTag: this.#masterTag,
            sessionStatus: this.#sessionStatus,
        };
    }

    #verifyPlayersReadiness(){
        for (const player of this.members){
            if (!player.isReadyToPlay){
                return false;
            }
        }
        return true;
    }
}