 class LinkedList {
    constructor () {
        this.head = null
        this.tail = null
    }

    /**
     * Appends a new node with the specified value to the end of the linked list.
     *
     * @param {any} value - The value to be stored in the new node.
     *
     * Steps:
     * 1. Create a new node instance.
     * 2. Assign the provided value to the new node's value property.
     * 3. Check if the linked list is empty (i.e., if there is no head).
     *    - If it is empty:
     *      a. Set the head of the linked list to the new node.
     *      b. Set the tail of the linked list to the new node.
     *    - If it is not empty:
     *      a. Set the next property of the new node to the current tail.
     *      b. Update the tail of the linked list to the new node.
     */
    append(value) {
        const newNode = new node()
        newNode.value = value
        if(!this.head) {
            this.head = newNode
            this.tail = newNode
        } else {
            this.tail.next = newNode; // Set the next of the current tail to the new node
            this.tail = newNode; // Update the tail to the new node
        }
    }

    prepend(value) {
        const newNode = new node()
        newNode.value = value
        if(!this.head) {
            this.head = newNode
            this.tail = newNode
        } else {
            newNode.next = this.head
            this.head = newNode
        }
    }

    size() {
        let count = 0
        let currentNode = this.head
        while(currentNode) {
            count++;
            currentNode = currentNode.next
        }
    }

    head() {
        return this.head ? this.head.value : null
    }

    tail() {
        return this.tail ? this.tail.value : null;
    }

    at(index) {
        let currentNode = this.head;
        let count = 0;
        while(currentNode) {
            if (count === index) {
                return currentNode.value;
            }
            count++;
            currentNode = currentNode.next; // Move to the next node
        }
        return null; // Return null if the index is out of bounds
    }

    find(value) {
        let currentNode = this.head 
        while(currentNode) {
            if(this.head.value === value) {
                return currentNode; // Return the node if the value matches
            }
            currentNode = currentNode.next
        }
        return null
    }

    toString() {
        let currentNode = this.head;
        let result = '';
        while (currentNode) {
            result += `(${currentNode.value}) -> `;
            currentNode = currentNode.next; // Move to the next node
        }
        result += 'null'; // End of the list
        return result; // Return the string representation of the list  
    }

    insertAt(value, index) {
        const newNode = new node();
        let count = 0;
        newNode.value = value;
        const currentNode = this.head
        while(currentNode) {
            if (currentNode.next === index) {
                newNode.next = currentNode.next; // Set the next of the new node to the current node's next
                currentNode.next = newNode; // Set the current node's next to the new node
            }
            count ++
            currentNode = currentNode.next; // Move to the next node
        }   
      }

      removeAt(index) {
        const currentNode = this.head
        while(currentNode) {
            if(currentNode === index) {
                if (currentNode === this.head) {
                    this.head = currentNode.next; // Update head if removing the first node
                } else {
                    let previousNode = this.head;
                    while (previousNode && previousNode.next !== currentNode) {
                        previousNode = previousNode.next; // Find the previous node
                    }
                    if (previousNode) {
                        previousNode.next = currentNode.next; // Bypass the current node
                    }
                }
                if (currentNode === this.tail) {
                    this.tail = null; // Update tail if removing the last node
                }
                return; // Exit after removing the node
            }
        }
      }
    


// Removes the last node from the linked list and returns its value.
pop() {
    if (!this.head) return null; // If the list is empty, return null

    if (this.head === this.tail) {
        const value = this.head.value; // Store the value to return
        this.head = null; // Remove the head
        this.tail = null; // Remove the tail
        return value; // Return the value of the removed node
    }

    let currentNode = this.head;
    while (currentNode.next !== this.tail) {
        currentNode = currentNode.next; // Traverse to the second last node
    }

    const value = this.tail.value; // Store the value to return
    this.tail = currentNode; // Update the tail to the second last node
    this.tail.next = null; // Remove the reference to the last node
    return value; // Return the value of the removed node
}

// Returns true if the passed in value is in the list and otherwise returns false
contains(value) {
    let currentNode = this.head;
    while (currentNode) {
        if (currentNode.value === value) {
            return true;
        }
        currentNode = currentNode.next;
    }
    return false;
}

toString() {

}
}
    

class node {
    constructor (value = null, next = null) {
        this.value = value
        this.next = next
    }
}

// example uses class syntax - adjust as necessary
const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

list.head = new node(1)
list.head.next = new node(2)

console.log(list.toString()); // Output: "dog"
