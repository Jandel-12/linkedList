//node

class Node{
    constructor(value){
        this.value = value;
        this.next = null;
    }
}

//list

export default class LinkedList{
    constructor(){
        this.head = null;
        this.tail = null;
        this.length = 0;
    }

    append(value){
        //create node

        const node = new Node(value);

        if(this.head === null)
            {
            this.head = this.tail = node
            }
        else
            {

            this.tail.next = node
            this.tail = node
            }

            this.length++;
    }

    prepend(value){
         const node = new Node(value);

        if(this.head === null)
            {
            this.head = this.tail = node
            }
        else
            {

            node.next = this.head
            this.head = node
            }

            this.length++;
    }

    toString(node = this.head){

        if(node === null) {
            return null
         }
        return `(${node.value}) -> ` + this.toString(node.next)
    }

     size() {
    return this.size;
    }

    currentHead(){

        if(this.head === null){
            return undefined
        }

        return this.head
    }

    currentTail(){

        if(this.tail === null){
            return undefined
        }

        return this.tail
    }


    at(index){
        if(index < 0){
            return undefined
        }
        
        let current = this.head;
        let i = 0;

        while(current !== null){
            if(index === i)
            {
                return current.value
            }

            current = current.next
            i++;
        }
        return undefined
    }

    pop(){

        if(this.head === null){
            return undefined
        }

        let removed = this.head.value;

        this.head = this.head.next
        this.length--
        
        return removed

    }

    contains(value){
        
        let current = this.head;
        let i = 0;

        while(current !== null){

            if(value === current.value)
            {
                return true
            }
            

            current = current.next
            i++;
        }
        return false
    }

    findIndex(value){
        
        let current = this.head;
        let i = 0;

        while(current !== null){

            if(value === current.value)
            {
                return i
            }
            

            current = current.next
            i++;
        }
        return -1
    }
}


