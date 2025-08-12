class Node:
    def __init__(self, value=None, next_node=None):
        self.value = value
        self.next_node = next_node

class LinkedList:
    def __init__(self):
        self.head = None
    
    def append(self, value):
        new_node = Node(value)
        if not self.head:
            self.head = new_node
        else:
            current = self.head
            while current.next_node:
                current = current.next_node
            current.next_node = new_node
            
    def prepend(self, value):
        new_node = Node(value, self.head)
        self.head = new_node
    
    def size(self):
        count = 0
        current = self.head
        while current:
            count += 1
            current = current.next_node
        return count

    def head(self):
        return self.head
    
    def tail(self):
        current = self.head
        while current.next_node:
            current = current.next_node
        return current
    def at(self, index):
        current = self 
        for _ in range(index):
            if current is None:
                return None
            current = current.next_node
        return current
    def pop(self):
        if not self.head:
            return None
        if not self.head.next_node:
            value = self.head.value
            self.head = None
            return value
        current = self.head
        while current.next_node and current.next_node.next_node:
            current = current.next_node
        value = current.next_node.value
        current.next_node = None
        return value
    
    def contains(self, value):
        current = self.head
        while current:
            if current.value == value:
                return True
            current = current.next_node
        return False
    
    def find(self, value):
        current = self.head
        index = 0
        while current:
            if current.value == value:
                index += 1
            current = current.next_node
        return index
    
    def to_string(self):
        current = self.head
        results = ""
        while current:
            results += f"{current.value} -> "
            current = current.next_node
        results += " None"
        return results
    
    def insertAt(self, value, index):
        if index < 0 or index > self.size():
            return None
        new_node = Node(value)
        if index == 0:
            new_node.next_node = self.head
            self.head = new_node
            return
        current = self.head
        for _ in range(index - 1):
            if current is None:
                return None
            current = current.next_node
        new_node.next_node = current.next_node
        current.next_node = new_node
                        
    
    def removeAt(self, index):
        if index < 0 and self.head is None:
            return None
        if index == 0:
            value = self.head.value
            self.head = self.head.next_node
            return value
        current = self.head
        for _ in range(index -1):
            if current is None or current.next_node is None:
                return None
            current = current.next_node
        if current.next_node == None:
            return None
        value = current.next_node.value
            


list = LinkedList()
list.append(1)  
list.append(2)
list.prepend(0)  # List should now be 0 -> 1 -> 2
list.insertAt(1.5, 1)  # List should now be 0 -> 1.5 -> 1 -> 2
list.removeAt(0)  # List should now be 1.5 -> 1 -> 2
print(list.contains(1.5))  # Should return True

print(list.to_string())  # Should return "1 -> 2 -> None"