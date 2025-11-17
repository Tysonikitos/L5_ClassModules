import User from "./user.js";

export default class MineralWater extends User {
  constructor(name, age, isAdmin, isCarbonated) {
    super(name, age, isAdmin);
    this._isCarbonated = isCarbonated; 
  }

  
  get isCarbonated() { return this._isCarbonated; }
  set isCarbonated(value) { this._isCarbonated = value; }

  
  show() {
    console.log(`Имя: ${this._name}, возраст: ${this._age}, админ: ${this._isAdmin}, газированная: ${this._isCarbonated}`);
  }

  static clone(obj) {
    return new MineralWater(obj._name, obj._age, obj._isAdmin, obj._isCarbonated);
  }
}
