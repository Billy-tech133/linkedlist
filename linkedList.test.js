const { linkedList } = require('./linkedList'); // Adjust the import based on your setup

describe('linkedList', () => {
    let list;

    beforeEach(() => {
        list = new linkedList();
    });

    test('should append nodes to the list', () => {
        list.append(1);
        list.append(2);
        expect(list.head.value).toBe(1);
        expect(list.tail.value).toBe(2);
        expect(list.size()).toBe(2);
    });

    test('should prepend nodes to the list', () => {
        list.prepend(1);
        list.prepend(2);
        expect(list.head.value).toBe(2);
        expect(list.tail.value).toBe(1);
        expect(list.size()).toBe(2);
    });

    test('should return the size of the list', () => {
        expect(list.size()).toBe(0);
        list.append(1);
        expect(list.size()).toBe(1);
        list.append(2);
        expect(list.size()).toBe(2);
    });

    test('should return the head value', () => {
        expect(list.head()).toBe(null);
        list.append(1);
        expect(list.head()).toBe(1);
    });

    test('should return the tail value', () => {
        expect(list.tail()).toBe(null);
        list.append(1);
        expect(list.tail()).toBe(1);
        list.append(2);
        expect(list.tail()).toBe(2);
    });

    test('should return the value at a specific index', () => {
        list.append(1);
        list.append(2);
        expect(list.at(0)).toBe(1);
        expect(list.at(1)).toBe(2);
        expect(list.at(2)).toBe(null);
    });

    test('should find a node by value', () => {
        list.append(1);
        list.append(2);
        expect(list.find(1)).not.toBe(null);
        expect(list.find(3)).toBe(null);
    });

    test('should insert a node at a specific index', () => {
        list.append(1);
        list.append(3);
        list.insertAt(2, 1);
        expect(list.at(1)).toBe(2);
        expect(list.size()).toBe(3);
    });

    test('should remove a node at a specific index', () => {
        list.append(1);
        list.append(2);
        list.append(3);
        list.removeAt(1);
        expect(list.at(1)).toBe(3);
        expect(list.size()).toBe(2);
    });

    test('should pop the last node from the list', () => {
        list.append(1);
        list.append(2);
        expect(list.pop()).toBe(2);
        expect(list.size()).toBe(1);
        expect(list.tail.value).toBe(1);
    });

    test('should check if the list contains a value', () => {
        list.append(1);
        expect(list.contains(1)).toBe(true);
        expect(list.contains(2)).toBe(false);
    });
});