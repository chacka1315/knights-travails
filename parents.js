export class Parents {
  constructor() {
    this.buckets = [];
  }
  hash(key) {
    const hashCode = 8 * key[0] + key[1];
    return hashCode;
  }

  set(key, parent) {
    const hashCode = this.hash(key);
    this.buckets[hashCode] = parent;
  }

  getParents(key) {
    const hashCode = this.hash(key);
    if (!this.buckets[hashCode]) return null;
    const parent = this.buckets[hashCode];
    return parent;
  }
}
