class MyHashMap {
    constructor() {
        this.matrix = [];
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key, value) {
        let found = false;
        for(let i=0;i<this.matrix.length;i++){
            if(this.matrix[i][0] === key){
                this.matrix[i][1] = value;
                found = true;
                break;
            }
        }
        if(found === false){
            let arr = [];
            arr.push(key);
            arr.push(value);
            this.matrix.push(arr);
        }
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key) {
        for(let i=0;i<this.matrix.length;i++){
            if(this.matrix[i][0] === key){
                return this.matrix[i][1];
            }
        }
        return -1;
    }

    /**
     * @param {number} key
     * @return {void}
     */
    remove(key) {
        for(let i=0;i<this.matrix.length;i++){
            if(this.matrix[i][0] === key){
                this.matrix.splice(i, 1);
                break;
            }
        }
    }
}

/**
 * Your MyHashMap object will be instantiated and called as such:
 * var obj = new MyHashMap()
 * obj.put(key,value)
 * var param_2 = obj.get(key)
 * obj.remove(key)
 */
