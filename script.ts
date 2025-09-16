function identity<T>(value: T): T {
    return value;
  }
  
  let a = identity<number>(5);      // a: number
  let b = identity<string>("hello"); // b: string
  