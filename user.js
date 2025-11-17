export default class User {
  constructor(name, age, isAdmin) {
    this._name = name;       
    this._age = age;         
    this._isAdmin = isAdmin; 
  }

  get name() { return this._name; }
  set name(value) { this._name = value; }

  get age() { return this._age; }
  set age(value) { this._age = value; }

  get isAdmin() { return this._isAdmin; }
  set isAdmin(value) { this._isAdmin = value; }

  show() {
    console.log(`Имя: ${this._name}, возраст: ${this._age}, админ: ${this._isAdmin}`);
  }

  delete() {
    this._name = null;
    this._age = null;
    this._isAdmin = null;
    console.log("Экземпляр удалён");
  }

  copy() {
    return this; 
  }

  #makeAdmin() {
    this._isAdmin = true;
  }

  // Статичный метод
  static clone(user) {
    return new User(user._name, user._age, user._isAdmin);
  }
}
