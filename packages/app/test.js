console.log("ci-rt test start", new Date().toISOString());
console.log("CI env keys:", Object.keys(process.env).filter(k => /^(VERCEL|CI|TURBO|GITHUB)/.test(k)).sort().join(","));
console.log("ok");
// trigger 1797091247
