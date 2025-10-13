function isValid(s: string): boolean {
  if (s.length !== 0 && !/\S/.test(s)) return false;
  const stack: string[] = [];
  const map: Record<string, string> = {
    "(": ")",
    "{": "}",
    "[": "]",
  };
  for (const char of s) {
    if (map[char]) {
      stack.push(map[char]);
    } else if (char !== stack.pop()) {
      return false;
    }
  }
  return stack.length === 0;
}
