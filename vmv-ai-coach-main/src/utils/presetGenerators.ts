export function generateRandom(length: number = 20, maxPage: number = 10): number[] {
  return Array.from({ length }, () => Math.floor(Math.random() * maxPage));
}

export function generateSequential(length: number = 20, maxPage: number = 10): number[] {
  const result: number[] = [];
  let current = 0;
  
  for (let i = 0; i < length; i++) {
    result.push(current);
    current = (current + 1) % maxPage;
  }
  
  return result;
}

export function generateLooping(length: number = 20): number[] {
  const loop = [0, 1, 2, 3, 0, 1, 4, 0, 1, 2, 3, 4];
  const result: number[] = [];
  
  for (let i = 0; i < length; i++) {
    result.push(loop[i % loop.length]);
  }
  
  return result;
}

export function generateLocalityHeavy(length: number = 20): number[] {
  const result: number[] = [];
  const hotSet = [2, 3, 4];
  
  for (let i = 0; i < length; i++) {
    if (Math.random() < 0.7) {
      // 70% chance to access hot set
      result.push(hotSet[Math.floor(Math.random() * hotSet.length)]);
    } else {
      // 30% chance to access cold pages
      result.push(Math.floor(Math.random() * 10));
    }
  }
  
  return result;
}
