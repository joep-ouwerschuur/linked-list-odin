import Node from "./Node.js"

export default class LinkedList {

  #head
  #tail
  #length

  constructor() {
    this.#head = null;
    this.#tail = null;
    this.#length = 0;
  }

  append = (value) => {

    const node = new Node(value)

    if (this.#head === null) {
      this.#head = node;
      this.#tail = node;
    } else {
      node.previousNode = this.#tail;
      this.#tail.nextNode = node;
      this.#tail = node;
    }

    this.#length++;
  }

  prepend = (value) => {

    const node = new Node(value);

    if (this.#head === null) {
      this.#head = node;
      this.#tail = node;
    } else {
      node.nextNode = this.#head;
      this.#head.previousNode = node;
      this.#head = node;
    }

    this.#length++;
  }

  size = () => {return this.#length}

  head = () => {return this.#head.value}

  tail = () => {return this.#tail.value}

  at = (index) => {
    if (index < 0 || index >= this.#length) {
      return null;
    }

    let currentNode = this.#head;
    let currentIndex = 0;

    while (currentIndex < index) {
      currentNode = currentNode.nextNode;
      currentIndex++;
    }

    return currentNode;
  }

  pop = () => {

    if (!this.#tail) {
      return undefined;
    }

    const nodeToRemove = this.#tail;

    if (this.#head === this.#tail) {
      this.#head = null;
      this.#tail = null;
    } else {
      this.#tail = nodeToRemove.previousNode;
      this.#tail.nextNode = null;
    }

    this.#length--;
    return nodeToRemove;
  }

  contains = (value) => {

    let currentNode = this.#head;

    while (currentNode) {
      if (currentNode.value === value) {
        return true;
      }

      currentNode = currentNode.nextNode;
    }

    return false;
  }

  findIndex = (value) => {

    let currentNode = this.#head;
    let currentIndex = 0;

    while (currentNode) {
      if (currentNode.value === value) {
        return currentIndex;
      }

      currentNode = currentNode.nextNode;
      currentIndex++;
    }

    return -1;
  }

  toString = () => {

    let currentNode = this.#head;

    let string = "";

    while (currentNode) {
      string += `( ${currentNode.value} ) -> `;
      currentNode = currentNode.nextNode;
    }

    return string + "null";
  }

  insertAt = (index, ...values) => {
    if (index < 0 || index > this.#length) {
      throw new RangeError("Index out of bounds");
    }

    if (values.length === 0) return;

    if (index === 0) {
      for (let i = values.length - 1; i >= 0; i--) {
        this.prepend(values[i]);
      }
      return;
    }

    if (index === this.#length) {
      values.forEach((value) => this.append(value));
      return;
    }

    let currentNode = this.#head;
    let currentIndex = 0;

    while (currentIndex < index) {
      currentNode = currentNode.nextNode;
      currentIndex++;
    }

    let previousNode = currentNode.previousNode;

    values.forEach((value) => {
      const node = new Node(value);

      node.previousNode = previousNode;
      node.nextNode = currentNode;

      previousNode.nextNode = node;
      currentNode.previousNode = node;

      previousNode = node;
      this.#length++;
    });
  }

  removeAt = (index) => {
    if (index < 0 || index >= this.#length) {
      throw new RangeError("Index out of bounds");
    }

    let currentNode = this.#head;
    let currentIndex = 0;

    while (currentIndex < index) {
      currentNode = currentNode.nextNode;
      currentIndex++;
    }

    if (currentNode.previousNode) {
      currentNode.previousNode.nextNode = currentNode.nextNode;
    } else {
      this.#head = currentNode.nextNode;
    }

    if (currentNode.nextNode) {
      currentNode.nextNode.previousNode = currentNode.previousNode;
    } else {
      this.#tail = currentNode.previousNode;
    }

    this.#length--;

    return currentNode;
  }
}
