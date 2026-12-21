class MyHashSet {
    constructor() {
        this.array = [];
    }

    /**
     * @param {number} key
     * @return {void}
     */
    add(key) {
        if (!this.contains(key)) {
            this.array.push(key);
        }
    }

    /**
     * @param {number} key
     * @return {void}
     */
    remove(key) {
        const index = this.array.indexOf(key);
        if (index !== -1) {
            this.array.splice(index, 1);
        }
    }

    /**
     * @param {number} key
     * @return {boolean}
     */
    contains(key) {
        for (let item of this.array) {
            if (item === key) {
                return true;
            }
        }
        return false;
    }
}
