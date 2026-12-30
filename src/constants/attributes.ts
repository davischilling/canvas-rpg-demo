import type { IAttributeDTO, AttributeNames } from "#src/objectTypes/attribute.ts";

export const ATTRIBUTES: IAttributeDTO[] = [{
    name: 'Strength' as AttributeNames,
    description: 'Physical power'
}, {
    name: 'Dexterity' as AttributeNames,
    description: 'Agility, reflexes'
}, {
    name: 'Constitution' as AttributeNames,
    description: 'Health, toughness'
}, {
    name: 'Wisdom' as AttributeNames,
    description: 'Awareness, intuition - cleric magic'
}, {
    name: 'Charisma' as AttributeNames,
    description: 'Persuading, lying - bard magic'
}] as const

export interface IScore {
    min: number;
    max: number;
    modifier: number;
}

export const BONUSES_SCORES: IScore[] = [{
    min: 8,
    max: 9,
    modifier: -1
}, {
    min: 10,
    max: 11,
    modifier: 0
}, {
    min: 12,
    max: 13,
    modifier: +1
}, {
    min: 14,
    max: 15,
    modifier: +2
}, {
    min: 16,
    max: 17,
    modifier: +3
}, {
    min: 18,
    max: 19,
    modifier: +4
}]