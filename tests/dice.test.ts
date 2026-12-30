import { describe, expect, test } from 'vitest'
import { Dice, DiceErrors } from '#src/entities/dice.ts'

describe("Dice class", () => {

  test("Must not allow changing dice values directly", () => {
    const modifier = 4;
    const d6 = new Dice({
      numberOfDices: 2,
      sides: 6,
      modifier
    })

    d6.toJSON().outcome = 4;
    expect(d6.toJSON().outcome).toBe(0)
  })

  describe("numberOfDices", () => {
    test('number of dices and amount of results must match when rolling the dices', () => {
      const d6 = new Dice({
        numberOfDices: 2,
        sides: 6,
        modifier: 1
      })
      d6.roll();
      expect(d6.toJSON().results.length).toBe(2)
    })

    test("can't roll zero or negative number of dice(s)", () => {
      expect(() => {
        new Dice({
          numberOfDices: 0,
          sides: 3,
          modifier: 1
        })
      }).toThrow(new DiceErrors("Can't roll zero or negative number of dice(s)"))
    })

    test("Throw if number of dices pass the max of 20 dices for a single roll", () => {
      expect(() => {
        new Dice({
          numberOfDices: 21,
          sides: 3,
          modifier: 1
        })
      }).toThrow(new DiceErrors("Can't roll more than 20 dices"))
    })
  })

  describe("Modifier", () => {
    test("should correctly apply negative modifier", () => {
      const modifier = -5;
      const d20 = new Dice({
        numberOfDices: 3,
        sides: 20,
        modifier
      })

      d20.roll()
      const results = d20.toJSON().results
      const sum = results.reduce((prev, current) => {
        return prev + current 
      }, 0)

      expect(d20.toJSON().outcome).toBe(sum + modifier)
    })

    test("modifier can't enforce negative values - minimum is one", () => {
      const modifier = -15;
      const d3 = new Dice({
        numberOfDices: 2,
        sides: 3,
        modifier
      })

      d3.roll()
      expect(d3.toJSON().outcome).toBe(1)
    })

    test("throw if modifier is not a valid number", () => {
      expect(() => {
        new Dice({
          numberOfDices: 1,
          sides: 3,
          modifier: "invalid" as any
        })
      }).toThrow(new DiceErrors("Invalid modifier"))
    })
  })

  describe("Number of Sides", () => {
    test("can't instantiate a dice with invalid number of sides", () => {
      expect(() => {
        new Dice({
          numberOfDices: 1,
          sides: 0 as any,
          modifier: 1
        })
      }).toThrow(new DiceErrors("Invalid dice number of sides"))
    })
  })

  describe("Outcome", () => {
    test('final result of multiple dice rolling must show correct outcome with applied modifier', () => {
      const modifier = 4;
      const d6 = new Dice({
        numberOfDices: 2,
        sides: 6,
        modifier
      })
  
      d6.roll()
      const results = d6.toJSON().results
      const sum = results.reduce((prev, current) => {
        return prev + current 
      }, 0)
  
      expect(d6.toJSON().outcome).toBe(sum + modifier)
    })

    test("check if each side of the dice has real chances", () => {
      let one = 0;
      let two = 0;
      let three = 0;
      let four = 0;
      let five = 0;
      let six = 0;

      const d6 = new Dice({
        numberOfDices: 1,
        sides: 6,
        modifier: 1
      })

      setTimeout(() => {
        for (let i = 0; i < 70_000; i++){
          d6.roll()
          switch(d6.toJSON().results[0]){
            case 1:
              one++;
              break;
            case 2:
              two++;
              break;
            case 3:
              three++;
              break;
            case 4:
              four++;
              break;
            case 5:
              five++;
              break;
            case 6:
              six++;
              break;
            default:
              break;
          } 
        }
        
        expect(one).toBeGreaterThan(10_000)
        expect(two).toBeGreaterThan(10_000)
        expect(three).toBeGreaterThan(10_000)
        expect(four).toBeGreaterThan(10_000)
        expect(five).toBeGreaterThan(10_000)
        expect(six).toBeGreaterThan(10_000)
      }, 0)

    })
  })
})