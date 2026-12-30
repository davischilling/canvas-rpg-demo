export type Side = 3 | 6 | 10 | 20;

export interface IDice {
    notation: string;
    numberOfDices: number;
    sides: Side;
    modifier: number;
    outcome: number;
    results: Array<number>;
}

export type DiceDTO = {
    numberOfDices: number;
    sides: Side;
    modifier: number;
}

export class DiceErrors extends Error {
    constructor(message: string){
        super(message)
        Object.setPrototypeOf(this, DiceErrors.prototype)
    }
}

export class Dice {
    private outcome: number = 0;
    private notation: string;
    private sides: Side;
    private modifier: number;
    private numberOfDices: number;
    private results: Array<number> = [];

    constructor(
        {
            numberOfDices,
            sides,
            modifier
        }: DiceDTO
    ){
        this.notation = `${numberOfDices}d${sides}${modifier}`;
        if (this.isValidSide(sides)){
            this.sides = sides
        } else {
            throw new DiceErrors("Invalid dice number of sides")
        }

        if (typeof modifier !== "number"){
            throw new DiceErrors("Invalid modifier")
        }
        this.modifier = modifier

        this.validateNumberOfDices(numberOfDices);
        this.numberOfDices = numberOfDices;
    }

    roll(): void{
        this.clearDice()
        for (let i = 0; i < this.numberOfDices; i++){
            const result = this.rollDice()
            this.results.push(result)
            this.outcome += result;
        }
        const outcome = this.outcome + this.modifier
        this.outcome = (outcome) < 1 ? 1 : outcome;
    }

    updateNumberOfDIces(newNumberOfDices: number){
        this.validateNumberOfDices(newNumberOfDices);
        this.numberOfDices = newNumberOfDices;
    }

    private validateNumberOfDices(numberOfDices: number): void{
        if (numberOfDices <= 0){
            throw new DiceErrors("Can't roll zero or negative number of dice(s)")
        } else if (numberOfDices > 20){
            throw new DiceErrors("Can't roll more than 20 dices")
        }
    }

    private clearDice(): void {
        this.outcome = 0;
        this.results = [];
    }

    private rollDice(){
        return Math.floor(Math.random() * (this.sides - 1 + 1)) + 1;
    }

    private isValidSide(side: Side): boolean {
        switch (side) {
            case 3:
                return true;
            case 6:
                return true;
            case 10:
                return true;
            case 20:
                return true;
            default:
                const _exhaustiveCheck: never = side;
                return _exhaustiveCheck;
        }
    }

    toJSON(): IDice {
        return {
            notation: this.notation,
            numberOfDices: this.numberOfDices,
            sides: this.sides,
            modifier: this.modifier,
            outcome: this.outcome,
            results: this.results
        }
    }
}
