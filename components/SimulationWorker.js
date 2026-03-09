export function simulateExecution(code) {
  const steps = code.split("\n").map((line, i) => ({
    step: i + 1,
    line,
    delay: i * 1000,
  }));
  return steps;
}
