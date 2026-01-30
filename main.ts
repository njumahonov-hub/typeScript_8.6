// 1


// function func(n: any): any {
//     return n
// }

// console.log(10);
// console.log("hello");

// // //

// function firstElement<T>(arr: T[]): T | undefined {
//   return arr[0];
// }

// const nums = [1, 2, 3];
// console.log( firstElement(nums));
  

// const words = ["salom", "dunyo"];
// console.log( firstElement(words));
   
// // //

// function lastElement<T>(arr: T[]): T | undefined {
//   return arr[arr.length-1];
// }

// const nums = [1, 2, 3];
// console.log( lastElement(nums));
  

// const words = ["salom", "dunyo"];
// console.log( lastElement(words));
   

// // //

// interface KeyValue<a, b> {
//   key: a;
//   value: b;
// }

// const item1: KeyValue<number, string> = {
//   key: 1,
//   value: "Salom"
// };

// // //

// function getLength<T extends { length: number }>(value: T): number {
//   return value.length;
// }

// console.log(getLength("Salom"));          
// console.log(getLength([1, 2, 3, 4]));     
// console.log(getLength({ length: 10 }));   


// // //

// function minValue(arr: number[]): number | undefined {
//   return arr.length === 0 ? undefined : Math.min(...arr);
// }


// console.log(minValue([5, 2, 9, 1, 7])); 

// 2

// function mergeObjects<T, U>(obj1: T, obj2: U): T & U {
//   return {
//     ...obj1,
//     ...obj2
//   };
// }

// const person = { name: "Ruslan", age: 20 };
// const contact = { email: "gmail", phone: "998904236768" };

// const merged = mergeObjects(person, contact);

// console.log(merged) 

// // //

// function sortArray<T extends number | string>(arr: T[]): T[] {
//   return [...arr].sort((a, b) => {
//     if (a < b) return -1;
//     if (a > b) return 1;
//     return 0;
//   });
// }


// console.log(sortArray([3, 1, 4, 2])); 

// // //

// interface Repository<T> {
//   create(item: T): void;
//   getAll(): T[];
//   update(index: number, item: T): void;
//   delete(index: number): void;
// }


// class InMemoryRepository<T> implements Repository<T> {
//   private data: T[] = [];

//   create(item: T): void {
//     this.data.push(item);
//   }

//   getAll(): T[] {
//     return this.data;
//   }

//   update(index: number, item: T): void {
//     if (index >= 0 && index < this.data.length) {
//       this.data[index] = item;
//     }
//   }

//   delete(index: number): void {
//     if (index >= 0 && index < this.data.length) {
//       this.data.splice(index, 1);
//     }
//   }
// }

// interface User {
//   id: number;
//   name: string;
// }

// const userRepo = new InMemoryRepository<User>();

// userRepo.create({ id: 1, name: "Ali" });
// userRepo.create({ id: 2, name: "Vali" });
// userRepo.update(0, { id: 1, name: "Ali Khan" });
// userRepo.delete(1);

// console.log(userRepo.getAll());

// // //

// class ArrayManager<T> {
//   private items: T[] = [];

//   add(item: T): void {
//     this.items.push(item);
//   }

//   remove(index: number): void {
//     if (index >= 0 && index < this.items.length) {
//       this.items.splice(index, 1);
//     }
//   }

//   getLength(): number {
//     return this.items.length;
//   }

//   getAll(): T[] {
//     return this.items;
//   }
// }


// const numManager = new ArrayManager<number>();
// numManager.add(10);
// numManager.add(20);
// console.log(numManager.getLength()); 

// // // 

// function identity<T extends number | string>(value: T): T {
//   return value;
// }

// console.log(identity(42));      
// console.log(identity("Salom")); 

// // //

// function arrfunc<T>(arr: T[]): T[] {
//   return Array.from(new Set(arr));
// }

// console.log(arrfunc([1, 2, 2, 3, 4, 4, 5]));


// // //

// class KeyValueStore<K, V> {
//   private store: Map<K, V> = new Map();

//   add(key: K, value: V): void {
//     this.store.set(key, value);
//   }

//   get(key: K): V | undefined {
//     return this.store.get(key);
//   }

//   getAll(): [K, V][] {
//     return Array.from(this.store.entries());
//   }
// }

// const store1 = new KeyValueStore<number, string>();
// store1.add(1, "Ruslam");
// store1.add(2, "Vali");
// console.log(store1.get(1)); 

// // //

// class Stack<T> {
//   private items: T[] = [];
//   private maxSize?: number; 

//   constructor(maxSize: number) {
//     this.maxSize = maxSize;
//   }


//   push(item: T): void {
//     if (this.maxSize !== undefined && this.items.length >= this.maxSize) {
//       throw new Error("Stack to'liq!");
//     }
//     this.items.push(item);
//   }

//   pop(): T | undefined {
//     return this.items.pop();
//   }

//   peek(): T | undefined {
//     return this.items[this.items.length - 1];
//   }

//   isEmpty(): boolean {
//     return this.items.length === 0;
//   }

//   isFull(): boolean {
//     return this.maxSize !== undefined && this.items.length >= this.maxSize;
//   }

//   size(): number {
//     return this.items.length;
//   }
// }

// const stack = new Stack<number>(5); 

// stack.push(10);


// console.log(stack.peek()); 
// console.log(stack.pop());  
// console.log(stack.peek()); 
// console.log(stack.isEmpty());

// // //

// function groupBy<T, K extends keyof any>(
//   array: T[],
//   keySelector: (item: T) => K
// ): Record<K, T[]> {
//   return array.reduce((result, item) => {
//     const key = keySelector(item);
//     if (!result[key]) {
//       result[key] = [];
//     }
//     result[key].push(item);
//     return result;
//   }, {} as Record<K, T[]>);
// }

// const users = [
//   { name: "Qodirjon", age: 20 },
//   { name: "Vali", age: 25 },
//   { name: "Hasan", age: 20 },
// ];


// const groupedByName = groupBy(users, user => user.name);
// console.log(groupedByName);

// // //
// function mergeKeyValue<K1 extends keyof any, V1, K2 extends keyof any, V2>(
//   obj1: Record<K1, V1>,
//   obj2: Record<K2, V2>
// ): Record<K1 | K2, V1 | V2> {
//   return { ...obj1, ...obj2 };
// }

// const user = { id: 1, name: "Ruslam" };
// const contact = { email: "Ruslan@mail.com", phone: "99890" };

// const merged = mergeKeyValue(user, contact);

// console.log(merged);

// // //

// class LimitedArray<T> {
//   private items: T[] = [];
//   private maxSize: number;

//   constructor(maxSize: number) {
//     this.maxSize = maxSize;
//   }

//   add(item: T): void {
//     if (this.items.length >= this.maxSize) {
//       throw new Error("Array maksimal uzunlikdan oshdi!");
//     }
//     this.items.push(item);
//   }

//   getLength(): number {
//     return this.items.length;
//   }

//   getAll(): T[] {
//     return [...this.items];
//   }
// }

// const limited = new LimitedArray<number>(3);

// limited.add(10);
// limited.add(20);
// limited.add(30);

// console.log(limited.getAll()); 

// try {
//   limited.add(40); 
// } catch (e:any) {
//   console.error(e.message);
// }
 

// 4

// class Queue<T> {
//   private items: T[] = [];
//   private maxSize?: number;

//   constructor(maxSize: number) {
//     this.maxSize = maxSize;
//   }


//   enqueue(item: T): void {
//     if (this.maxSize !== undefined && this.items.length >= this.maxSize) {
//       throw new Error("Queue to'liq!");
//     }
//     this.items.push(item);
//   }

//   dequeue(): T | undefined {
//     return this.items.shift();
//   }

//   peek(): T | undefined {
//     return this.items[0];
//   }

//   isEmpty(): boolean {
//     return this.items.length === 0;
//   }

//   isFull(): boolean {
//     return this.maxSize !== undefined && this.items.length >= this.maxSize;
//   }

//   size(): number {
//     return this.items.length;
//   }
// }

// const queue = new Queue<number>(3); 

// queue.enqueue(10);
// queue.enqueue(20);
// queue.enqueue(30);

// console.log(queue.peek()); 
// console.log(queue.dequeue());
// console.log(queue.peek());
// console.log(queue.isEmpty()); 


// try {
//   queue.enqueue(40); 
// } catch (e: any) {
//   console.error(e.message);
// }

// // //

// interface NestedObject<T> {
//   [key: string]: T | NestedObject<T>;
// }


// function printNested<T>(obj: NestedObject<T>, indent: string = ""): void {
//   for (const key in obj) {
//     const value = obj[key];
//     if (typeof value === "object" && value !== null && !Array.isArray(value)) {
//       console.log(`${indent}${key}:`);
//       printNested(value as NestedObject<T>, indent + "  "); 
//     } else {
//       console.log(`${indent}${key}: ${value}`);
//     }
//   }
// }

// const data: NestedObject<number | string> = {
//   a: 1,
//   b: {
//     b1: 2,
//     b2: {
//       b21: 3,
//       b22: "hello"
//     }
//   },
//   c: "world"
// };

// printNested(data);

// // //

// function filterByType<T>(arr: any[], type: "string" | "number" | "boolean" | "object" | "function"): T[] {
//   return arr.filter((item): item is T => typeof item === type);
// }

// const mixed = [1, "salom", true, 2, "dunyo", false];

// const numbers = filterByType<number>(mixed, "number");
// console.log(numbers); 
// const strings = filterByType<string>(mixed, "string");
// console.log(strings); 

// const booleans = filterByType<boolean>(mixed, "boolean");
// console.log(booleans); 

// // //

// function uniqueArray<T>(arr: T[]): T[] {
//   return Array.from(new Set(arr));
// }

// const numbers = [1, 2, 2, 3, 4, 4, 5];
// console.log(uniqueArray(numbers)); 

// // //

// class KeyValueStore<T, U> {
//   private store: Map<T, U> = new Map()

//   add(key: T, value: U): void {
//     this.store.set(key, value);
//   }

//   get(key: T): U | undefined {
//     return this.store.get(key);
//   }

//   getAll(): [T, U][] {
//     return Array.from(this.store.entries());
//   }

//   remove(key: T): void {
//     this.store.delete(key);
//   }
// }


// const store = new KeyValueStore<string, number>();

// store.add("apples", 10);
// store.add("bananas", 20);

// console.log(store.get("apples")); 
// console.log(store.getAll()); 



