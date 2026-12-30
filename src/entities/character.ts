import { ATTRIBUTES } from "#src/constants/attributes.ts";
import { Attribute, type AttributeNames, type IAttribute } from "#src/objectTypes/attribute.ts";

export interface ICharacter {
    name: string;
    playerTag: string;
    points: number;
}

export type CharacterDTO = {
    name: string;
    playerTag: string;
}


export class Character implements ICharacter {
    #playerTag: string;
    #name: string;
    #points: number = 27;
    #attributes: IAttribute[];

    get name(): string {
        return this.#name;
    }

    get playerTag(): string {
        return this.#playerTag;
    }

    get points(): number {
        return this.#points;
    }

    get attributes(): IAttribute[] {
        return this.#attributes;
    }

    constructor({ name, playerTag }: CharacterDTO){
        this.#name = name;
        this.#playerTag = playerTag;
        this.#attributes = this.#instantiateAttributes();
    }

    increaseAttribute(attr: AttributeNames){
        const attribute = this.#attributes.find(a => a.name === attr)
        if (attribute){
            attribute.increaseAttribute()
            this.#points++;
        }
    }

    decreaseAttribute(attr: AttributeNames){
        const attribute = this.#attributes.find(a => a.name === attr)
        if (attribute){
            attribute.decreaseAttribute()
            this.#points--;
        }
    }

    toJSON(){
        return {
            playerTag: this.#playerTag,
            name: this.#name,
            points: this.#points,
            attributes: this.#attributes,
        }
    }

    #instantiateAttributes(): IAttribute[] {
        let attributes: IAttribute[] = [];
        for (const attr of ATTRIBUTES){
            attributes.push(new Attribute({
                name: attr.name,
                description: attr.description
            }))
        }
        return attributes;
    }
}
