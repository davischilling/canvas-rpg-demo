import { BONUSES_SCORES } from "#src/constants/attributes.ts";

export type AttributeNames = 'Strength' |
'Dexterity' |
'Constitution' |
'Intelligence' |
'Wisdom' | 
'Charisma';

export interface IAttribute {
    name: AttributeNames;
    description: string;
    points: number;
    modifier: number;
    increaseAttribute: () => void;
    decreaseAttribute: () => void;
}

export interface IAttributeDTO {
    name: AttributeNames;
    description: string;
}

export class Attribute implements IAttribute {
    #name: AttributeNames;
    #description: string;
    #points: number = 8;
    #modifier: number = -1;

    constructor({ name, description }: IAttributeDTO) {
        this.#name = name;
        this.#description = description;
    }

    get name(): AttributeNames {
        return this.#name;
    }

    get description(): string {
        return this.#description;
    }

    get points(): number {
        return this.#points;
    }

    get modifier(): number {
        return this.#modifier;
    }
    
    increaseAttribute(){
        this.#points++;
        this.#calculateModifier();
    }

    decreaseAttribute(){
        this.#points--;
        this.#calculateModifier();
    }

    #calculateModifier(){
        for (const bonus of BONUSES_SCORES){
            if (
                this.#points === bonus.min ||
                this.#points === bonus.max ||
                (this.#points > bonus.min && this.#points > bonus.max)
            ){
                this.#modifier === bonus.modifier;
            }
        }
    }
}