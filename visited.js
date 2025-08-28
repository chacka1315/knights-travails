export class Visited {
  constructor() {
    this.buckets = [];
  }
  hash(key) {
    const hashCode = key[0] + key[1];
    return hashCode;
  }

  set(key) {
    let hashCode = this.hash(key);
    if (!this.buckets[hashCode]) {
      this.buckets[hashCode] = [];
      this.buckets[hashCode].push(key);
    } else if (!this.has(key)) {
      this.buckets[hashCode].push(key);
    }
  }

  has(key) {
    const hashCode = this.hash(key);
    let isContains = false;
    if (!this.buckets[hashCode]) return false;
    this.buckets[hashCode].forEach((position) => {
      if (key[0] === position[0] && key[1] === position[1])
        return (isContains = true);
    });
    return isContains;
  }
}
