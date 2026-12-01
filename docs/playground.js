(() => {
  // Interactive client-side runners for parameterized Project Euler problems.
  // Each entry defines input fields, validation bounds, and an exact JS/BigInt solver.

  function isPrime(n) {
    if (n < 2) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;
    for (let i = 3; i * i <= n; i += 2) {
      if (n % i === 0) return false;
    }
    return true;
  }

  function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b !== 0) {
      const t = a % b;
      a = b;
      b = t;
    }
    return a;
  }

  function gcdBig(a, b) {
    a = a < 0n ? -a : a;
    b = b < 0n ? -b : b;
    while (b !== 0n) {
      const t = a % b;
      a = b;
      b = t;
    }
    return a;
  }

  function sievePrimes(limit) {
    const isP = new Uint8Array(limit);
    isP.fill(1);
    if (limit > 0) isP[0] = 0;
    if (limit > 1) isP[1] = 0;
    for (let i = 2; i * i < limit; i++) {
      if (isP[i]) {
        for (let j = i * i; j < limit; j += i) isP[j] = 0;
      }
    }
    const primes = [];
    for (let i = 2; i < limit; i++) {
      if (isP[i]) primes.push(i);
    }
    return { isP, primes };
  }

  function phiSieve(limit) {
    const phi = new Int32Array(limit);
    for (let i = 0; i < limit; i++) phi[i] = i;
    for (let i = 2; i < limit; i++) {
      if (phi[i] === i) {
        for (let j = i; j < limit; j += i) {
          phi[j] -= Math.floor(phi[j] / i);
        }
      }
    }
    return phi;
  }

  window.EULER_PLAYGROUND = {
    1: {
      params: [{ name: "limit", label: "Upper bound (< N)", type: "number", default: 1000, min: 1, max: 100000000 }],
      run: ([limit]) => {
        const n = BigInt(limit - 1);
        const sumMul = (k) => {
          const m = n / k;
          return (k * m * (m + 1n)) / 2n;
        };
        return (sumMul(3n) + sumMul(5n) - sumMul(15n)).toString();
      },
    },
    2: {
      params: [{ name: "limit", label: "Max Fibonacci value", type: "number", default: 4000000, min: 2, max: 1000000000000000 }],
      run: ([limit]) => {
        let a = 1n, b = 2n, sum = 0n;
        const lim = BigInt(limit);
        while (b <= lim) {
          if (b % 2n === 0n) sum += b;
          const next = a + b;
          a = b;
          b = next;
        }
        return sum.toString();
      },
    },
    3: {
      params: [{ name: "num", label: "Target integer", type: "number", default: 600851475143, min: 2, max: 9007199254740991 }],
      run: ([num]) => {
        let n = num, maxP = 1;
        for (let d = 2; d * d <= n; d += d === 2 ? 1 : 2) {
          while (n % d === 0) {
            maxP = d;
            n = Math.floor(n / d);
          }
        }
        if (n > 1) maxP = n;
        return String(maxP);
      },
    },
    4: {
      params: [{ name: "digits", label: "Digits per factor", type: "number", default: 3, min: 1, max: 4 }],
      run: ([digits]) => {
        const lo = Math.pow(10, digits - 1);
        const hi = Math.pow(10, digits) - 1;
        let best = 0;
        for (let i = hi; i >= lo; i--) {
          if (i * hi <= best) break;
          for (let j = i; j >= lo; j--) {
            const p = i * j;
            if (p <= best) break;
            const s = String(p);
            if (s === s.split("").reverse().join("")) best = p;
          }
        }
        return String(best);
      },
    },
    5: {
      params: [{ name: "n", label: "Divisible by 1..N", type: "number", default: 20, min: 1, max: 40 }],
      run: ([n]) => {
        let lcm = 1n;
        for (let i = 2n; i <= BigInt(n); i++) {
          lcm = (lcm * i) / gcdBig(lcm, i);
        }
        return lcm.toString();
      },
    },
    6: {
      params: [{ name: "n", label: "First N natural numbers", type: "number", default: 100, min: 1, max: 100000 }],
      run: ([n]) => {
        const N = BigInt(n);
        const sum = (N * (N + 1n)) / 2n;
        const sumSq = (N * (N + 1n) * (2n * N + 1n)) / 6n;
        return (sum * sum - sumSq).toString();
      },
    },
    7: {
      params: [{ name: "k", label: "k-th prime", type: "number", default: 10001, min: 1, max: 100000 }],
      run: ([k]) => {
        let count = 0, candidate = 1;
        while (count < k) {
          candidate++;
          if (isPrime(candidate)) count++;
        }
        return String(candidate);
      },
    },
    9: {
      params: [{ name: "sum", label: "Triplet sum (a+b+c)", type: "number", default: 1000, min: 12, max: 10000 }],
      run: ([sum]) => {
        for (let a = 1; a < sum / 3; a++) {
          for (let b = a + 1; b < (sum - a) / 2; b++) {
            const c = sum - a - b;
            if (a * a + b * b === c * c) return String(a * b * c);
          }
        }
        return "No triplet found";
      },
    },
    10: {
      params: [{ name: "limit", label: "Primes below N", type: "number", default: 2000000, min: 2, max: 5000000 }],
      run: ([limit]) => {
        const { primes } = sievePrimes(limit);
        let sum = 0n;
        for (const p of primes) sum += BigInt(p);
        return sum.toString();
      },
    },
    12: {
      params: [{ name: "divisors", label: "Min divisors (> D)", type: "number", default: 500, min: 1, max: 1000 }],
      run: ([divisors]) => {
        const countDiv = (n) => {
          let cnt = 1, temp = n;
          for (let d = 2; d * d <= temp; d++) {
            let exp = 0;
            while (temp % d === 0) {
              temp = Math.floor(temp / d);
              exp++;
            }
            cnt *= exp + 1;
          }
          if (temp > 1) cnt *= 2;
          return cnt;
        };
        for (let i = 1; ; i++) {
          const a = i % 2 === 0 ? i / 2 : i;
          const b = i % 2 === 0 ? i + 1 : (i + 1) / 2;
          if (countDiv(a) * countDiv(b) > divisors) return String((i * (i + 1)) / 2);
        }
      },
    },
    14: {
      params: [{ name: "limit", label: "Starting number < N", type: "number", default: 1000000, min: 2, max: 2000000 }],
      run: ([limit]) => {
        const memo = new Int32Array(limit);
        memo[1] = 1;
        let bestLen = 1, bestStart = 1;
        for (let i = 2; i < limit; i++) {
          let n = i, steps = 0;
          while (n >= limit || memo[n] === 0) {
            n = n % 2 === 0 ? n / 2 : 3 * n + 1;
            steps++;
          }
          const len = steps + memo[n];
          memo[i] = len;
          if (len > bestLen) {
            bestLen = len;
            bestStart = i;
          }
        }
        return String(bestStart);
      },
    },
    15: {
      params: [{ name: "grid", label: "Grid size (N x N)", type: "number", default: 20, min: 1, max: 500 }],
      run: ([grid]) => {
        let res = 1n;
        for (let i = 1n; i <= BigInt(grid); i++) {
          res = (res * (BigInt(grid) + i)) / i;
        }
        return res.toString();
      },
    },
    16: {
      params: [{ name: "power", label: "Exponent (2^N)", type: "number", default: 1000, min: 0, max: 10000 }],
      run: ([power]) => {
        const val = (2n ** BigInt(power)).toString();
        let sum = 0;
        for (const ch of val) sum += ch.charCodeAt(0) - 48;
        return String(sum);
      },
    },
    17: {
      params: [{ name: "limit", label: "Numbers 1..N", type: "number", default: 1000, min: 1, max: 1000 }],
      run: ([limit]) => {
        const ones = [0, 3, 3, 5, 4, 4, 3, 5, 5, 4, 3, 6, 6, 8, 8, 7, 7, 9, 8, 8];
        const tens = [0, 0, 6, 6, 5, 5, 5, 7, 6, 6];
        const letters = (n) => {
          if (n === 1000) return 11; // onethousand
          let len = 0;
          if (n >= 100) {
            len += ones[Math.floor(n / 100)] + 7; // hundred
            if (n % 100 !== 0) len += 3; // and
            n %= 100;
          }
          if (n >= 20) {
            len += tens[Math.floor(n / 10)] + ones[n % 10];
          } else {
            len += ones[n];
          }
          return len;
        };
        let sum = 0;
        for (let i = 1; i <= limit; i++) sum += letters(i);
        return String(sum);
      },
    },
    19: {
      params: [
        { name: "startYear", label: "Start year", type: "number", default: 1901, min: 1900, max: 2500 },
        { name: "endYear", label: "End year", type: "number", default: 2000, min: 1900, max: 2500 },
      ],
      run: ([startYear, endYear]) => {
        if (startYear > endYear) return "Start year must be <= End year";
        const daysInMonth = (m, y) => {
          if (m === 2) return (y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0)) ? 29 : 28;
          return [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m];
        };
        let dow = 1; // 1900-01-01 was Monday (1)
        let count = 0;
        for (let y = 1900; y <= endYear; y++) {
          for (let m = 1; m <= 12; m++) {
            if (y >= startYear && dow === 0) count++;
            dow = (dow + daysInMonth(m, y)) % 7;
          }
        }
        return String(count);
      },
    },
    20: {
      params: [{ name: "n", label: "Factorial (N!)", type: "number", default: 100, min: 0, max: 2000 }],
      run: ([n]) => {
        let fact = 1n;
        for (let i = 2n; i <= BigInt(n); i++) fact *= i;
        let sum = 0;
        for (const ch of fact.toString()) sum += ch.charCodeAt(0) - 48;
        return String(sum);
      },
    },
    21: {
      params: [{ name: "limit", label: "Amicable numbers < N", type: "number", default: 10000, min: 10, max: 200000 }],
      run: ([limit]) => {
        const d = new Int32Array(limit);
        for (let i = 1; i * 2 < limit; i++) {
          for (let j = i * 2; j < limit; j += i) d[j] += i;
        }
        let sum = 0;
        for (let a = 2; a < limit; a++) {
          const b = d[a];
          if (b !== a && b < limit && d[b] === a) sum += a;
        }
        return String(sum);
      },
    },
    23: {
      params: [{ name: "limit", label: "Max sum limit", type: "number", default: 28123, min: 12, max: 50000 }],
      run: ([limit]) => {
        const d = new Int32Array(limit + 1);
        for (let i = 1; i * 2 <= limit; i++) {
          for (let j = i * 2; j <= limit; j += i) d[j] += i;
        }
        const abund = [];
        for (let i = 12; i <= limit; i++) {
          if (d[i] > i) abund.push(i);
        }
        const can = new Uint8Array(limit + 1);
        for (let i = 0; i < abund.length; i++) {
          for (let j = i; j < abund.length; j++) {
            const s = abund[i] + abund[j];
            if (s > limit) break;
            can[s] = 1;
          }
        }
        let sum = 0;
        for (let i = 1; i <= limit; i++) {
          if (!can[i]) sum += i;
        }
        return String(sum);
      },
    },
    24: {
      params: [
        { name: "k", label: "k-th permutation", type: "number", default: 1000000, min: 1, max: 3628800 },
        { name: "chars", label: "Alphabet string", type: "text", default: "0123456789" },
      ],
      run: ([k, chars]) => {
        const arr = String(chars).split("").sort();
        const n = arr.length;
        if (n === 0 || n > 12) return "Alphabet length must be 1..12";
        const fact = [1];
        for (let i = 1; i <= n; i++) fact[i] = fact[i - 1] * i;
        if (k > fact[n]) return `Max permutation is ${fact[n]}`;
        let rem = k - 1, out = "";
        for (let i = n; i >= 1; i--) {
          const idx = Math.floor(rem / fact[i - 1]);
          rem %= fact[i - 1];
          out += arr.splice(idx, 1)[0];
        }
        return out;
      },
    },
    25: {
      params: [{ name: "digits", label: "Number of digits", type: "number", default: 1000, min: 1, max: 5000 }],
      run: ([digits]) => {
        if (digits === 1) return "1";
        let a = 1n, b = 1n, idx = 2;
        const target = 10n ** BigInt(digits - 1);
        while (b < target) {
          const nxt = a + b;
          a = b;
          b = nxt;
          idx++;
        }
        return String(idx);
      },
    },
    26: {
      params: [{ name: "limit", label: "Denominator d < N", type: "number", default: 1000, min: 2, max: 5000 }],
      run: ([limit]) => {
        let bestD = 0, bestLen = 0;
        for (let d = 2; d < limit; d++) {
          const seen = new Int32Array(d);
          let rem = 1 % d, pos = 1;
          while (rem !== 0 && seen[rem] === 0) {
            seen[rem] = pos++;
            rem = (rem * 10) % d;
          }
          if (rem !== 0) {
            const len = pos - seen[rem];
            if (len > bestLen) {
              bestLen = len;
              bestD = d;
            }
          }
        }
        return String(bestD);
      },
    },
    27: {
      params: [{ name: "limit", label: "|a|, |b| <= N", type: "number", default: 1000, min: 10, max: 2000 }],
      run: ([limit]) => {
        const { isP, primes } = sievePrimes(limit + 1);
        let bestLen = 0, bestProd = 0;
        for (const b of primes) {
          for (let a = -limit + 1; a < limit; a += 2) {
            let n = 0;
            while (true) {
              const v = n * n + a * n + b;
              if (v < 2 || (v < isP.length ? !isP[v] : !isPrime(v))) break;
              n++;
            }
            if (n > bestLen) {
              bestLen = n;
              bestProd = a * b;
            }
          }
        }
        return String(bestProd);
      },
    },
    28: {
      params: [{ name: "size", label: "Odd spiral size (N x N)", type: "number", default: 1001, min: 1, max: 1000001 }],
      run: ([size]) => {
        if (size % 2 === 0) return "Size must be odd";
        let sum = 1n;
        for (let n = 3n; n <= BigInt(size); n += 2n) {
          sum += 4n * n * n - 6n * (n - 1n);
        }
        return sum.toString();
      },
    },
    29: {
      params: [{ name: "limit", label: "Max a, b (2..N)", type: "number", default: 100, min: 2, max: 300 }],
      run: ([limit]) => {
        const seen = new Set();
        for (let a = 2n; a <= BigInt(limit); a++) {
          let p = a;
          for (let b = 2; b <= limit; b++) {
            p *= a;
            seen.add(p.toString());
          }
        }
        return String(seen.size);
      },
    },
    30: {
      params: [{ name: "power", label: "Digit power (K)", type: "number", default: 5, min: 2, max: 6 }],
      run: ([power]) => {
        const pows = Array.from({ length: 10 }, (_, d) => Math.pow(d, power));
        let digits = 1;
        while (digits * pows[9] >= Math.pow(10, digits - 1)) digits++;
        const limit = digits * pows[9];
        let sum = 0;
        for (let i = 2; i <= limit; i++) {
          let t = i, s = 0;
          while (t > 0) {
            s += pows[t % 10];
            t = Math.floor(t / 10);
          }
          if (s === i) sum += i;
        }
        return String(sum);
      },
    },
    31: {
      params: [{ name: "target", label: "Target pence", type: "number", default: 200, min: 1, max: 20000 }],
      run: ([target]) => {
        const coins = [1, 2, 5, 10, 20, 50, 100, 200];
        const dp = new Array(target + 1).fill(0n);
        dp[0] = 1n;
        for (const c of coins) {
          for (let v = c; v <= target; v++) dp[v] += dp[v - c];
        }
        return dp[target].toString();
      },
    },
    32: {
      params: [{ name: "digits", label: "Pandigital 1..N", type: "number", default: 9, min: 4, max: 9 }],
      run: ([digits]) => {
        const target = Array.from({ length: digits }, (_, i) => String(i + 1)).join("");
        const prods = new Set();
        const maxProd = Math.pow(10, Math.ceil(digits / 2));
        for (let a = 1; a < maxProd; a++) {
          for (let b = a + 1; ; b++) {
            const p = a * b;
            const s = `${a}${b}${p}`;
            if (s.length > digits) break;
            if (s.length === digits && s.split("").sort().join("") === target) {
              prods.add(p);
            }
          }
        }
        let sum = 0;
        for (const p of prods) sum += p;
        return String(sum);
      },
    },
    33: {
      params: [{ name: "digits", label: "Digits in num/den", type: "number", default: 2, min: 2, max: 2 }],
      run: ([digits]) => {
        let numP = 1, denP = 1;
        for (let n = 10; n < 100; n++) {
          for (let d = n + 1; d < 100; d++) {
            const n1 = Math.floor(n / 10), n0 = n % 10;
            const d1 = Math.floor(d / 10), d0 = d % 10;
            if (n0 === 0 && d0 === 0) continue;
            if ((n0 === d1 && n * d0 === d * n1) || (n1 === d0 && n * d1 === d * n0)) {
              numP *= n;
              denP *= d;
            }
          }
        }
        return String(denP / gcd(numP, denP));
      },
    },
    35: {
      params: [{ name: "limit", label: "Circular primes < N", type: "number", default: 1000000, min: 2, max: 2000000 }],
      run: ([limit]) => {
        const { isP } = sievePrimes(limit);
        let cnt = 0;
        for (let p = 2; p < limit; p++) {
          if (!isP[p]) continue;
          const s = String(p);
          let ok = true;
          for (let r = 1; r < s.length; r++) {
            const rot = Number(s.slice(r) + s.slice(0, r));
            if (rot >= limit || !isP[rot]) { ok = false; break; }
          }
          if (ok) cnt++;
        }
        return String(cnt);
      },
    },
    36: {
      params: [{ name: "limit", label: "Palindromes < N", type: "number", default: 1000000, min: 2, max: 5000000 }],
      run: ([limit]) => {
        const isPal = (s) => s === s.split("").reverse().join("");
        let sum = 0n;
        for (let i = 1; i < limit; i += 2) {
          if (isPal(String(i)) && isPal(i.toString(2))) sum += BigInt(i);
        }
        return sum.toString();
      },
    },
    37: {
      params: [{ name: "count", label: "First K truncatable primes", type: "number", default: 11, min: 1, max: 11 }],
      run: ([count]) => {
        const { isP } = sievePrimes(1000000);
        let found = 0, sum = 0;
        for (let p = 11; found < count && p < 1000000; p += 2) {
          if (!isP[p]) continue;
          const s = String(p);
          let ok = true;
          for (let i = 1; i < s.length; i++) {
            if (!isP[Number(s.slice(i))] || !isP[Number(s.slice(0, i))]) {
              ok = false;
              break;
            }
          }
          if (ok) {
            sum += p;
            found++;
          }
        }
        return String(sum);
      },
    },
    39: {
      params: [{ name: "maxP", label: "Max perimeter <= N", type: "number", default: 1000, min: 12, max: 10000 }],
      run: ([maxP]) => {
        const cnt = new Int32Array(maxP + 1);
        for (let m = 2; 2 * m * (m + 1) <= maxP; m++) {
          for (let n = 1; n < m; n++) {
            if ((m - n) % 2 === 1 && gcd(m, n) === 1) {
              const p0 = 2 * m * (m + n);
              for (let p = p0; p <= maxP; p += p0) cnt[p]++;
            }
          }
        }
        let bestP = 0, bestC = 0;
        for (let p = 12; p <= maxP; p++) {
          if (cnt[p] > bestC) { bestC = cnt[p]; bestP = p; }
        }
        return String(bestP);
      },
    },
    45: {
      params: [{ name: "afterT", label: "Triangle index > T_n", type: "number", default: 285, min: 1, max: 100000 }],
      run: ([afterT]) => {
        const isPent = (x) => {
          const disc = 1 + 24 * x;
          const s = Math.floor(Math.sqrt(disc));
          return s * s === disc && (1 + s) % 6 === 0;
        };
        for (let h = Math.floor(afterT / 2) + 1; ; h++) {
          const val = h * (2 * h - 1);
          const tIdx = 2 * h - 1;
          if (tIdx > afterT && isPent(val)) return String(val);
        }
      },
    },
    47: {
      params: [{ name: "consec", label: "Consecutive integers (K)", type: "number", default: 4, min: 2, max: 4 }],
      run: ([consec]) => {
        const limit = 250000;
        const distinct = new Uint8Array(limit);
        for (let i = 2; i < limit; i++) {
          if (distinct[i] === 0) {
            for (let j = i; j < limit; j += i) distinct[j]++;
          }
        }
        let streak = 0;
        for (let i = 2; i < limit; i++) {
          streak = distinct[i] === consec ? streak + 1 : 0;
          if (streak === consec) return String(i - consec + 1);
        }
        return "-1";
      },
    },
    48: {
      params: [
        { name: "n", label: "Sum 1^1 + ... + N^N", type: "number", default: 1000, min: 1, max: 10000 },
        { name: "digits", label: "Last K digits", type: "number", default: 10, min: 1, max: 18 },
      ],
      run: ([n, digits]) => {
        const mod = 10n ** BigInt(digits);
        const modPow = (base, exp) => {
          let res = 1n, b = base % mod, e = exp;
          while (e > 0n) {
            if (e & 1n) res = (res * b) % mod;
            b = (b * b) % mod;
            e >>= 1n;
          }
          return res;
        };
        let sum = 0n;
        for (let i = 1n; i <= BigInt(n); i++) sum = (sum + modPow(i, i)) % mod;
        return sum.toString().padStart(digits, "0");
      },
    },
    49: {
      params: [{ name: "limit", label: "Upper bound (< N)", type: "number", default: 10000, min: 1000, max: 10000 }],
      run: ([limit]) => {
        const { isP } = sievePrimes(limit);
        const sig = (x) => String(x).split("").sort().join("");
        for (let a = 1001; a < limit; a += 2) {
          if (a === 1487 || !isP[a]) continue;
          for (let d = 2; a + 2 * d < limit; d += 2) {
            const b = a + d, c = a + 2 * d;
            if (isP[b] && isP[c] && sig(a) === sig(b) && sig(a) === sig(c)) {
              return `${a}${b}${c}`;
            }
          }
        }
        return "-1";
      },
    },
    50: {
      params: [{ name: "limit", label: "Prime below N", type: "number", default: 1000000, min: 10, max: 2000000 }],
      run: ([limit]) => {
        const { isP, primes } = sievePrimes(limit);
        const pref = [0];
        for (const p of primes) {
          if (pref[pref.length - 1] + p >= limit) break;
          pref.push(pref[pref.length - 1] + p);
        }
        let bestLen = 0, bestPrime = 0;
        for (let i = 0; i < pref.length; i++) {
          for (let j = i + bestLen + 1; j < pref.length; j++) {
            const s = pref[j] - pref[i];
            if (s >= limit) break;
            if (isP[s]) {
              bestLen = j - i;
              bestPrime = s;
            }
          }
        }
        return String(bestPrime);
      },
    },
    51: {
      params: [{ name: "family", label: "Prime family size", type: "number", default: 8, min: 2, max: 8 }],
      run: ([family]) => {
        const limit = 1000000;
        const { isP } = sievePrimes(limit);
        for (let p = 11; p < limit; p += 2) {
          if (!isP[p]) continue;
          const s = String(p);
          const pos = Array.from({ length: 10 }, () => []);
          for (let i = 0; i < s.length; i++) pos[s.charCodeAt(i) - 48].push(i);
          for (let d = 0; d <= 10 - family; d++) {
            if (pos[d].length === 0) continue;
            let cnt = 0;
            const startK = pos[d][0] === 0 ? 1 : 0;
            for (let k = startK; k < 10; k++) {
              const arr = s.split("");
              for (const idx of pos[d]) arr[idx] = String(k);
              if (isP[Number(arr.join(""))]) cnt++;
            }
            if (cnt >= family) return String(p);
          }
        }
        return "-1";
      },
    },
    52: {
      params: [{ name: "maxMult", label: "Multiples 1x..Kx", type: "number", default: 6, min: 2, max: 6 }],
      run: ([maxMult]) => {
        const sig = (x) => String(x).split("").sort().join("");
        for (let x = 1; ; x++) {
          const s = sig(x);
          let ok = true;
          for (let m = 2; m <= maxMult; m++) {
            if (sig(x * m) !== s) { ok = false; break; }
          }
          if (ok) return String(x);
        }
      },
    },
    53: {
      params: [
        { name: "maxN", label: "Max n (1..N)", type: "number", default: 100, min: 1, max: 500 },
        { name: "threshold", label: "Exceeding threshold", type: "number", default: 1000000, min: 1, max: 1000000000000 },
      ],
      run: ([maxN, threshold]) => {
        const thresh = BigInt(threshold);
        let count = 0, row = [1n];
        for (let n = 1; n <= maxN; n++) {
          const next = [1n];
          for (let r = 1; r < n; r++) {
            const val = row[r - 1] + row[r];
            next.push(val);
            if (val > thresh) count++;
          }
          next.push(1n);
          row = next;
        }
        return String(count);
      },
    },
    55: {
      params: [{ name: "limit", label: "Lychrel numbers < N", type: "number", default: 10000, min: 10, max: 50000 }],
      run: ([limit]) => {
        const revStr = (s) => s.split("").reverse().join("");
        let cnt = 0;
        for (let i = 1; i < limit; i++) {
          let cur = BigInt(i), isLychrel = true;
          for (let step = 0; step < 50; step++) {
            const s = cur.toString();
            cur = cur + BigInt(revStr(s));
            const cs = cur.toString();
            if (cs === revStr(cs)) { isLychrel = false; break; }
          }
          if (isLychrel) cnt++;
        }
        return String(cnt);
      },
    },
    56: {
      params: [{ name: "limit", label: "a, b < N", type: "number", default: 100, min: 2, max: 200 }],
      run: ([limit]) => {
        let best = 0;
        for (let a = 2n; a < BigInt(limit); a++) {
          let p = a;
          for (let b = 2; b < limit; b++) {
            p *= a;
            let s = 0;
            for (const ch of p.toString()) s += ch.charCodeAt(0) - 48;
            if (s > best) best = s;
          }
        }
        return String(best);
      },
    },
    57: {
      params: [{ name: "limit", label: "First N expansions", type: "number", default: 1000, min: 1, max: 5000 }],
      run: ([limit]) => {
        let n = 3n, d = 2n, cnt = 0;
        for (let i = 1; i <= limit; i++) {
          if (n.toString().length > d.toString().length) cnt++;
          const nn = n + 2n * d;
          const nd = n + d;
          n = nn;
          d = nd;
        }
        return String(cnt);
      },
    },
    58: {
      params: [{ name: "percent", label: "Ratio below P%", type: "number", default: 10, min: 5, max: 50 }],
      run: ([percent]) => {
        let primes = 0, total = 1, cur = 1;
        for (let side = 3; ; side += 2) {
          const step = side - 1;
          for (let k = 0; k < 4; k++) {
            cur += step;
            if (k < 3 && isPrime(cur)) primes++;
          }
          total += 4;
          if (primes * 100 < percent * total) return String(side);
        }
      },
    },
    61: {
      params: [{ name: "digits", label: "Digits per number", type: "number", default: 4, min: 4, max: 4 }],
      run: () => {
        const types = [
          (n) => (n * (n + 1)) / 2,
          (n) => n * n,
          (n) => (n * (3 * n - 1)) / 2,
          (n) => n * (2 * n - 1),
          (n) => (n * (5 * n - 3)) / 2,
          (n) => n * (3 * n - 2),
        ];
        const lists = types.map((fn) => {
          const arr = [];
          for (let n = 1; ; n++) {
            const v = fn(n);
            if (v >= 10000) break;
            if (v >= 1000 && v % 100 >= 10) arr.push(v);
          }
          return arr;
        });
        const dfs = (usedMask, firstVal, curVal, sum) => {
          if (usedMask === 63) {
            return curVal % 100 === Math.floor(firstVal / 100) ? sum : 0;
          }
          const needPrefix = curVal % 100;
          for (let t = 0; t < 6; t++) {
            if (usedMask & (1 << t)) continue;
            for (const v of lists[t]) {
              if (Math.floor(v / 100) === needPrefix) {
                const res = dfs(usedMask | (1 << t), firstVal, v, sum + v);
                if (res > 0) return res;
              }
            }
          }
          return 0;
        };
        for (const v of lists[5]) {
          const ans = dfs(1 << 5, v, v, v);
          if (ans > 0) return String(ans);
        }
        return "-1";
      },
    },
    62: {
      params: [{ name: "perms", label: "Exact permutations", type: "number", default: 5, min: 2, max: 6 }],
      run: ([perms]) => {
        let map = new Map(), curLen = 1;
        for (let i = 1n; ; i++) {
          const cube = i * i * i;
          const s = cube.toString();
          if (s.length > curLen) {
            let best = null;
            for (const arr of map.values()) {
              if (arr.length === perms && (best === null || arr[0] < best)) best = arr[0];
            }
            if (best !== null) return best.toString();
            map.clear();
            curLen = s.length;
          }
          const key = s.split("").sort().join("");
          if (!map.has(key)) map.set(key, []);
          map.get(key).push(cube);
        }
      },
    },
    64: {
      params: [{ name: "limit", label: "N <= limit", type: "number", default: 10000, min: 2, max: 50000 }],
      run: ([limit]) => {
        let odd = 0;
        for (let n = 2; n <= limit; n++) {
          const a0 = Math.floor(Math.sqrt(n));
          if (a0 * a0 === n) continue;
          let m = 0, d = 1, a = a0, period = 0;
          while (a !== 2 * a0) {
            m = d * a - m;
            d = Math.floor((n - m * m) / d);
            a = Math.floor((a0 + m) / d);
            period++;
          }
          if (period % 2 === 1) odd++;
        }
        return String(odd);
      },
    },
    65: {
      params: [{ name: "term", label: "k-th convergent of e", type: "number", default: 100, min: 1, max: 1000 }],
      run: ([term]) => {
        let n0 = 1n, n1 = 2n;
        for (let k = 2; k <= term; k++) {
          const c = k % 3 === 0 ? BigInt((2 * k) / 3) : 1n;
          const n2 = c * n1 + n0;
          n0 = n1;
          n1 = n2;
        }
        let sum = 0;
        for (const ch of (term === 1 ? 2n : n1).toString()) sum += ch.charCodeAt(0) - 48;
        return String(sum);
      },
    },
    66: {
      params: [{ name: "range", label: "D <= N", type: "number", default: 1000, min: 2, max: 2000 }],
      run: ([range]) => {
        let maxX = 0n, bestD = 0;
        for (let d = 2; d <= range; d++) {
          const a0 = Math.floor(Math.sqrt(d));
          if (a0 * a0 === d) continue;
          let m = 0, den = 1, a = a0, step = 0;
          let hPrev = 1n, hCur = BigInt(a0);
          while (true) {
            m = den * a - m;
            den = Math.floor((d - m * m) / den);
            a = Math.floor((a0 + m) / den);
            step++;
            if (den === 1 && step % 2 === 0) break;
            const hNext = BigInt(a) * hCur + hPrev;
            hPrev = hCur;
            hCur = hNext;
          }
          if (hCur > maxX) {
            maxX = hCur;
            bestD = d;
          }
        }
        return String(bestD);
      },
    },
    68: {
      params: [{ name: "gon", label: "Magic N-gon (3 or 5)", type: "number", default: 5, min: 3, max: 5 }],
      run: ([gon]) => {
        if (gon === 4) return "No magic 4-gon max defined";
        const n = gon * 2;
        const used = new Uint8Array(n + 1);
        const outer = new Array(gon), inner = new Array(gon);
        let best = "";
        const dfs = (idx, targetSum) => {
          if (idx === gon) {
            if (outer[gon - 1] + inner[gon - 1] + inner[0] !== targetSum) return;
            let s = "";
            for (let i = 0; i < gon; i++) {
              s += `${outer[i]}${inner[i]}${inner[(i + 1) % gon]}`;
            }
            if ((gon === 3 || s.length === 16) && s > best) best = s;
            return;
          }
          const minOut = idx === 0 ? 1 : outer[0] + 1;
          for (let o = minOut; o <= n; o++) {
            if (used[o]) continue;
            used[o] = 1;
            outer[idx] = o;
            if (idx === 0) {
              for (let i1 = 1; i1 <= n; i1++) {
                if (used[i1]) continue;
                used[i1] = 1;
                inner[0] = i1;
                for (let i2 = 1; i2 <= n; i2++) {
                  if (used[i2]) continue;
                  used[i2] = 1;
                  inner[1] = i2;
                  dfs(1, o + i1 + i2);
                  used[i2] = 0;
                }
                used[i1] = 0;
              }
            } else if (idx < gon - 1) {
              const nextIn = targetSum - o - inner[idx];
              if (nextIn >= 1 && nextIn <= n && !used[nextIn]) {
                used[nextIn] = 1;
                inner[idx + 1] = nextIn;
                dfs(idx + 1, targetSum);
                used[nextIn] = 0;
              }
            } else {
              dfs(idx + 1, targetSum);
            }
            used[o] = 0;
          }
        };
        dfs(0, 0);
        return best;
      },
    },
    69: {
      params: [{ name: "limit", label: "n <= N", type: "number", default: 1000000, min: 2, max: 1000000000000000 }],
      run: ([limit]) => {
        let prod = 1;
        for (let p = 2; prod * p <= limit; p++) {
          if (isPrime(p)) prod *= p;
        }
        return String(prod);
      },
    },
    70: {
      params: [{ name: "limit", label: "n < N", type: "number", default: 10000000, min: 10, max: 10000000 }],
      run: ([limit]) => {
        const phi = phiSieve(limit);
        const isPerm = (a, b) => {
          const cnt = new Int32Array(10);
          while (a > 0) { cnt[a % 10]++; a = Math.floor(a / 10); }
          while (b > 0) { cnt[b % 10]--; b = Math.floor(b / 10); }
          for (let i = 0; i < 10; i++) if (cnt[i] !== 0) return false;
          return true;
        };
        let res = 0, mn = Infinity;
        for (let i = 2; i < limit; i++) {
          const val = i / phi[i];
          if (val < mn && isPerm(i, phi[i])) {
            mn = val;
            res = i;
          }
        }
        return String(res);
      },
    },
    71: {
      params: [
        { name: "limit", label: "Max denominator d <= N", type: "number", default: 1000000, min: 8, max: 5000000 },
        { name: "num", label: "Target numerator", type: "number", default: 3, min: 1, max: 100 },
        { name: "den", label: "Target denominator", type: "number", default: 7, min: 2, max: 100 },
      ],
      run: ([limit, num, den]) => {
        let bestN = 0, bestD = 1;
        for (let d = 1; d <= limit; d++) {
          const n = Math.floor((num * d - 1) / den);
          if (n * bestD > bestN * d) {
            bestN = n;
            bestD = d;
          }
        }
        return String(bestN / gcd(bestN, bestD));
      },
    },
    72: {
      params: [{ name: "limit", label: "Max denominator d <= N", type: "number", default: 1000000, min: 2, max: 2000000 }],
      run: ([limit]) => {
        const phi = phiSieve(limit + 1);
        let sum = 0n;
        for (let i = 2; i <= limit; i++) sum += BigInt(phi[i]);
        return sum.toString();
      },
    },
    73: {
      params: [
        { name: "limit", label: "Max denominator d <= N", type: "number", default: 12000, min: 4, max: 30000 },
        { name: "deno1", label: "Left fraction 1/D1", type: "number", default: 3, min: 2, max: 20 },
        { name: "deno2", label: "Right fraction 1/D2", type: "number", default: 2, min: 2, max: 20 },
      ],
      run: ([limit, deno1, deno2]) => {
        if (deno1 <= deno2) return "D1 must be > D2";
        const st = [[deno1, deno2]];
        let res = 0;
        while (st.length > 0) {
          const [l, r] = st.pop();
          const m = l + r;
          if (m <= limit) {
            res++;
            st.push([l, m], [m, r]);
          }
        }
        return String(res);
      },
    },
    74: {
      params: [
        { name: "limit", label: "Starting number < N", type: "number", default: 1000000, min: 10, max: 1000000 },
        { name: "term", label: "Non-repeating terms", type: "number", default: 60, min: 1, max: 60 },
      ],
      run: ([limit, term]) => {
        const fact = [1, 1, 2, 6, 24, 120, 720, 5040, 40320, 362880];
        const sumF = (n) => {
          let s = 0;
          while (n > 0) { s += fact[n % 10]; n = Math.floor(n / 10); }
          return s;
        };
        const cnt = new Int32Array(2600000);
        cnt[169] = cnt[363601] = cnt[1454] = 3;
        cnt[871] = cnt[45361] = 2;
        cnt[872] = cnt[45362] = 2;
        let res = 0;
        for (let i = 1; i < limit; i++) {
          if (cnt[i] === 0) {
            const chain = [];
            let cur = i, tail = 0;
            while (true) {
              if (cnt[cur] !== 0) { tail = cnt[cur]; break; }
              chain.push(cur);
              const nxt = sumF(cur);
              if (nxt === cur) { tail = 0; break; }
              cur = nxt;
            }
            let len = tail + chain.length;
            for (const x of chain) cnt[x] = len--;
          }
          if (cnt[i] === term) res++;
        }
        return String(res);
      },
    },
    75: {
      params: [{ name: "limit", label: "Max wire length L <= N", type: "number", default: 1500000, min: 12, max: 2000000 }],
      run: ([limit]) => {
        const cnt = new Int32Array(limit + 1);
        for (let m = 2; 2 * m * (m + 1) <= limit; m++) {
          for (let n = 1; n < m; n++) {
            if ((m - n) % 2 === 1 && gcd(m, n) === 1) {
              const p0 = 2 * m * (m + n);
              for (let p = p0; p <= limit; p += p0) cnt[p]++;
            }
          }
        }
        let res = 0;
        for (let i = 12; i <= limit; i++) if (cnt[i] === 1) res++;
        return String(res);
      },
    },
    76: {
      params: [{ name: "n", label: "Integer partitions of N", type: "number", default: 100, min: 2, max: 1000 }],
      run: ([n]) => {
        const dp = new Array(n + 1).fill(0n);
        dp[0] = 1n;
        for (let k = 1; k < n; k++) {
          for (let s = k; s <= n; s++) dp[s] += dp[s - k];
        }
        return dp[n].toString();
      },
    },
    77: {
      params: [{ name: "target", label: "Min prime ways (> W)", type: "number", default: 5000, min: 1, max: 100000 }],
      run: ([target]) => {
        const { primes } = sievePrimes(1000);
        for (let n = 2; ; n++) {
          const dp = new Int32Array(n + 1);
          dp[0] = 1;
          for (const p of primes) {
            if (p > n) break;
            for (let s = p; s <= n; s++) dp[s] += dp[s - p];
          }
          if (dp[n] > target) return String(n);
        }
      },
    },
    78: {
      params: [{ name: "div", label: "Divisible by D", type: "number", default: 1000000, min: 2, max: 1000000 }],
      run: ([div]) => {
        const p = [1];
        for (let n = 1; ; n++) {
          let val = 0;
          for (let k = 1; ; k++) {
            const g1 = (k * (3 * k - 1)) / 2;
            const g2 = (k * (3 * k + 1)) / 2;
            if (g1 > n) break;
            const sign = k % 2 === 1 ? 1 : -1;
            val = (val + sign * p[n - g1]) % div;
            if (g2 <= n) val = (val + sign * p[n - g2]) % div;
          }
          val = ((val % div) + div) % div;
          if (val === 0) return String(n);
          p.push(val);
        }
      },
    },
    80: {
      params: [{ name: "limit", label: "First N natural numbers", type: "number", default: 100, min: 2, max: 200 }],
      run: ([limit]) => {
        const ten100 = 10n ** 198n;
        let total = 0;
        for (let n = 1; n <= limit; n++) {
          const s = Math.floor(Math.sqrt(n));
          if (s * s === n) continue;
          const target = BigInt(n) * ten100;
          let lo = 1n, hi = 10n ** 100n;
          while (lo <= hi) {
            const mid = (lo + hi) >> 1n;
            if (mid * mid <= target) lo = mid + 1n;
            else hi = mid - 1n;
          }
          const str = hi.toString();
          for (let i = 0; i < 100; i++) total += str.charCodeAt(i) - 48;
        }
        return String(total);
      },
    },
    85: {
      params: [{ name: "target", label: "Nearest rectangle count", type: "number", default: 2000000, min: 1, max: 100000000 }],
      run: ([target]) => {
        let bestDiff = Infinity, bestArea = 0;
        for (let w = 1; w <= 2000; w++) {
          const cw = (w * (w + 1)) / 2;
          if (cw > target * 2) break;
          for (let h = w; h <= 2000; h++) {
            const rects = cw * ((h * (h + 1)) / 2);
            const diff = Math.abs(rects - target);
            if (diff < bestDiff) { bestDiff = diff; bestArea = w * h; }
            if (rects > target) break;
          }
        }
        return String(bestArea);
      },
    },
    86: {
      params: [{ name: "target", label: "Exceeding solutions (> T)", type: "number", default: 1000000, min: 1, max: 2000000 }],
      run: ([target]) => {
        let count = 0;
        for (let a = 1; ; a++) {
          for (let bc = 2; bc <= 2 * a; bc++) {
            const sq = a * a + bc * bc;
            const r = Math.floor(Math.sqrt(sq));
            if (r * r === sq) {
              count += bc <= a ? Math.floor(bc / 2) : a - Math.floor((bc + 1) / 2) + 1;
            }
          }
          if (count > target) return String(a);
        }
      },
    },
    87: {
      params: [{ name: "limit", label: "Triples below N", type: "number", default: 50000000, min: 28, max: 50000000 }],
      run: ([limit]) => {
        const { primes } = sievePrimes(Math.floor(Math.sqrt(limit)) + 1);
        const ok = new Uint8Array(limit);
        let res = 0;
        for (const p1 of primes) {
          const v1 = p1 * p1;
          if (v1 >= limit) break;
          for (const p2 of primes) {
            const v2 = v1 + p2 * p2 * p2;
            if (v2 >= limit) break;
            for (const p3 of primes) {
              const v3 = v2 + p3 * p3 * p3 * p3;
              if (v3 >= limit) break;
              if (!ok[v3]) { ok[v3] = 1; res++; }
            }
          }
        }
        return String(res);
      },
    },
    88: {
      params: [{ name: "maxK", label: "Max set size 2..K", type: "number", default: 12000, min: 2, max: 15000 }],
      run: ([maxK]) => {
        const minPS = new Int32Array(maxK + 1).fill(0x7fffffff);
        const dfs = (prod, sum, cnt, startF) => {
          const k = prod - sum + cnt;
          if (k <= maxK) {
            if (prod < minPS[k]) minPS[k] = prod;
            for (let f = startF; prod * f <= 2 * maxK; f++) {
              dfs(prod * f, sum + f, cnt + 1, f);
            }
          }
        };
        dfs(1, 0, 0, 2);
        const uniq = new Set();
        for (let k = 2; k <= maxK; k++) uniq.add(minPS[k]);
        let res = 0;
        for (const v of uniq) res += v;
        return String(res);
      },
    },
    90: {
      params: [{ name: "cubes", label: "Number of cubes", type: "number", default: 2, min: 2, max: 2 }],
      run: () => {
        const masks = [];
        for (let m = 0; m < 1024; m++) {
          let bits = 0, t = m;
          while (t) { bits += t & 1; t >>= 1; }
          if (bits === 6) {
            let eff = m;
            if ((eff & (1 << 6)) || (eff & (1 << 9))) eff |= (1 << 6) | (1 << 9);
            masks.push(eff);
          }
        }
        const sq = [[0,1],[0,4],[0,9],[1,6],[2,5],[3,6],[4,9],[6,4],[8,1]];
        let res = 0;
        for (let i = 0; i < masks.length; i++) {
          for (let j = i; j < masks.length; j++) {
            let ok = true;
            for (const [a, b] of sq) {
              if (!(((masks[i] >> a) & 1 && (masks[j] >> b) & 1) ||
                    ((masks[i] >> b) & 1 && (masks[j] >> a) & 1))) {
                ok = false; break;
              }
            }
            if (ok) res++;
          }
        }
        return String(res);
      },
    },
    91: {
      params: [{ name: "limit", label: "Grid 0..N", type: "number", default: 50, min: 1, max: 200 }],
      run: ([limit]) => {
        let count = 3 * limit * limit;
        for (let x = 1; x <= limit; x++) {
          for (let y = 1; y <= limit; y++) {
            const g = gcd(x, y);
            const dx = y / g, dy = x / g;
            count += Math.min(Math.floor((limit - x) / dx), Math.floor(y / dy));
            count += Math.min(Math.floor(x / dx), Math.floor((limit - y) / dy));
          }
        }
        return String(count);
      },
    },
    92: {
      params: [{ name: "limit", label: "Starting numbers < N", type: "number", default: 10000000, min: 10, max: 10000000 }],
      run: ([limit]) => {
        const dest = new Uint8Array(600);
        const nextNum = (n) => {
          let s = 0;
          while (n > 0) { const d = n % 10; s += d * d; n = Math.floor(n / 10); }
          return s;
        };
        for (let i = 1; i < 600; i++) {
          let c = i;
          while (c !== 1 && c !== 89) c = nextNum(c);
          dest[i] = c;
        }
        const sumSq = new Uint16Array(limit);
        let res = 0;
        for (let i = 1; i < limit; i++) {
          const d = i % 10;
          sumSq[i] = sumSq[Math.floor(i / 10)] + d * d;
          if (dest[sumSq[i]] === 89) res++;
        }
        return String(res);
      },
    },
    94: {
      params: [{ name: "maxPerim", label: "Max perimeter", type: "number", default: 1000000000, min: 10, max: 1000000000000000 }],
      run: ([maxPerim]) => {
        let x = 2n, y = 1n, sum = 0n;
        const lim = BigInt(maxPerim);
        while (true) {
          const pPlus = 2n * x + 2n;
          const pMinus = 2n * x - 2n;
          if (pMinus > lim) break;
          if ((2n * x + 1n) % 3n === 0n && (2n * x + 1n) / 3n > 1n && pPlus <= lim) sum += pPlus;
          if ((2n * x - 1n) % 3n === 0n && (2n * x - 1n) / 3n > 1n && pMinus <= lim) sum += pMinus;
          const nx = 2n * x + 3n * y;
          const ny = x + 2n * y;
          x = nx;
          y = ny;
        }
        return sum.toString();
      },
    },
    95: {
      params: [{ name: "range", label: "Max chain element <= N", type: "number", default: 1000000, min: 100, max: 1000000 }],
      run: ([range]) => {
        const sumDiv = new Int32Array(range + 1).fill(1);
        sumDiv[0] = sumDiv[1] = 0;
        for (let i = 2; i * 2 <= range; i++) {
          for (let j = i * 2; j <= range; j += i) sumDiv[j] += i;
        }
        const visited = new Uint8Array(range + 1);
        let res = -1, maxChain = 0;
        for (let num = 2; num <= range; num++) {
          if (visited[num]) continue;
          const chain = [num];
          visited[num] = 1;
          let valid = true;
          while (true) {
            const nxt = sumDiv[chain[chain.length - 1]];
            if (nxt <= 1 || nxt > range) { valid = false; break; }
            const idx = chain.indexOf(nxt);
            if (idx !== -1) {
              chain.splice(0, idx);
              break;
            }
            if (visited[nxt]) { valid = false; break; }
            visited[nxt] = 1;
            chain.push(nxt);
          }
          if (valid && chain.length > maxChain) {
            maxChain = chain.length;
            res = Math.min(...chain);
          }
        }
        return String(res);
      },
    },
    100: {
      params: [{ name: "minTotal", label: "Min total discs (> N)", type: "number", default: 1000000000000, min: 1, max: 1000000000000000 }],
      run: ([minTotal]) => {
        let b = 15n, n = 21n;
        const lim = BigInt(minTotal);
        while (n <= lim) {
          const nb = 3n * b + 2n * n - 2n;
          const nn = 4n * b + 3n * n - 3n;
          b = nb;
          n = nn;
        }
        return b.toString();
      },
    },
    101: {
      params: [{ name: "degree", label: "Polynomial degree", type: "number", default: 10, min: 1, max: 12 }],
      run: ([degree]) => {
        const u = (n) => {
          let val = 0n, p = 1n, bn = BigInt(-n);
          for (let i = 0; i <= degree; i++) {
            val += p;
            p *= bn;
          }
          return val;
        };
        const seq = [];
        for (let n = 1; n <= degree; n++) seq.push(u(n));
        let sumFIT = 0n;
        for (let k = 1; k <= degree; k++) {
          let diff = seq.slice(0, k);
          let fit = 0n;
          while (diff.length > 0) {
            fit += diff[diff.length - 1];
            const nextDiff = [];
            for (let i = 1; i < diff.length; i++) nextDiff.push(diff[i] - diff[i - 1]);
            diff = nextDiff;
          }
          sumFIT += fit;
        }
        return sumFIT.toString();
      },
    },
    106: {
      params: [{ name: "n", label: "Set size N", type: "number", default: 12, min: 4, max: 20 }],
      run: ([n]) => {
        const nCr = (N, R) => {
          let res = 1n;
          for (let i = 1n; i <= BigInt(R); i++) res = (res * (BigInt(N) - BigInt(R) + i)) / i;
          return res;
        };
        let res = 0n;
        for (let k = 2; 2 * k <= n; k++) {
          const c2k = nCr(2 * k, k);
          const cat = c2k / BigInt(k + 1);
          res += nCr(n, 2 * k) * (c2k / 2n - cat);
        }
        return res.toString();
      },
    },
    108: {
      params: [{ name: "target", label: "Distinct solutions (> K)", type: "number", default: 1000, min: 1, max: 5000 }],
      run: ([target]) => {
        const threshold = 2 * target - 1;
        for (let n = 1; ; n++) {
          let temp = n, divSq = 1;
          for (let p = 2; p * p <= temp; p += p === 2 ? 1 : 2) {
            if (temp % p === 0) {
              let e = 0;
              while (temp % p === 0) { temp = Math.floor(temp / p); e++; }
              divSq *= 2 * e + 1;
            }
          }
          if (temp > 1) divSq *= 3;
          if (divSq > threshold) return String(n);
        }
      },
    },
    109: {
      params: [{ name: "maxScore", label: "Checkout score < N", type: "number", default: 100, min: 3, max: 171 }],
      run: ([maxScore]) => {
        const all = [], doubles = [];
        for (let i = 1; i <= 20; i++) {
          all.push(i, 2 * i, 3 * i);
          doubles.push(2 * i);
        }
        all.push(25, 50);
        doubles.push(50);
        let ways = 0;
        for (const d of doubles) {
          if (d < maxScore) ways++;
          for (let i = 0; i < all.length; i++) {
            if (all[i] + d < maxScore) ways++;
            for (let j = i; j < all.length; j++) {
              if (all[i] + all[j] + d < maxScore) ways++;
            }
          }
        }
        return String(ways);
      },
    },
    110: {
      params: [{ name: "target", label: "Distinct solutions (> K)", type: "number", default: 4000000, min: 1, max: 100000000 }],
      run: ([target]) => {
        const primes = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n, 41n, 43n, 47n];
        const threshold = BigInt(2 * target - 1);
        let bestN = null;
        const dfs = (idx, maxExp, curN, divSq) => {
          if (divSq > threshold) {
            if (bestN === null || curN < bestN) bestN = curN;
            return;
          }
          if (idx >= primes.length) return;
          let nextN = curN;
          for (let e = 1; e <= maxExp; e++) {
            nextN *= primes[idx];
            if (bestN !== null && nextN >= bestN) break;
            dfs(idx + 1, e, nextN, divSq * BigInt(2 * e + 1));
          }
        };
        dfs(0, 60, 1n, 1n);
        return bestN.toString();
      },
    },
  };
})();
