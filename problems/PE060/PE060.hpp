/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE060() {
	auto mulMod = [](unsigned long long a, unsigned long long b, unsigned long long m) {
		return (unsigned long long)((unsigned __int128)a * b % m);
	};
	auto powMod = [&](unsigned long long base, unsigned long long exp, unsigned long long m) {
		unsigned long long res = 1;
		base %= m;
		while (exp > 0) {
			if (exp & 1) res = mulMod(res, base, m);
			base = mulMod(base, base, m);
			exp >>= 1;
		}
		return res;
	};
	auto isPrime64 = [&](unsigned long long n) {
		if (n < 2) return false;
		static const unsigned long long small[] = {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37};
		for (unsigned long long p : small) {
			if (n == p) return true;
			if (n % p == 0) return false;
		}
		unsigned long long d = n - 1;
		int s = 0;
		while ((d & 1) == 0) {
			d >>= 1;
			s++;
		}
		for (unsigned long long a : {2ULL, 325ULL, 9375ULL, 28178ULL, 450775ULL, 9780504ULL, 1795265022ULL}) {
			if (a % n == 0) continue;
			unsigned long long x = powMod(a, d, n);
			if (x == 1 || x == n - 1) continue;
			bool comp = true;
			for (int r = 1; r < s; r++) {
				x = mulMod(x, x, n);
				if (x == n - 1) {
					comp = false;
					break;
				}
			}
			if (comp) return false;
		}
		return true;
	};

	const int limit = 10000;
	vector<bool> sieve(limit, true);
	vector<int> primes;
	vector<unsigned long long> pow10;
	for (int i = 2; i < limit; i++) {
		if (sieve[i]) {
			if (i != 2 && i != 5) {
				primes.push_back(i);
				unsigned long long p10 = 10;
				while (p10 <= (unsigned long long)i) p10 *= 10;
				pow10.push_back(p10);
			}
			for (int j = i * i; j < limit; j += i) {
				sieve[j] = false;
			}
		}
	}

	int n = primes.size();
	vector<vector<int>> adj(n);
	auto canPair = [&](int i, int j) {
		unsigned long long ab = (unsigned long long)primes[i] * pow10[j] + primes[j];
		unsigned long long ba = (unsigned long long)primes[j] * pow10[i] + primes[i];
		return isPrime64(ab) && isPrime64(ba);
	};

	for (int i = 0; i < n; i++) {
		for (int j = i + 1; j < n; j++) {
			if (canPair(i, j)) {
				adj[i].push_back(j);
			}
		}
	}

	int bestSum = INT_MAX;
	for (int i = 0; i < n; i++) {
		if (primes[i] * 5 >= bestSum) break;
		for (int j : adj[i]) {
			if (primes[i] + primes[j] * 4 >= bestSum) break;
			for (int k : adj[j]) {
				if (!binary_search(adj[i].begin(), adj[i].end(), k)) continue;
				if (primes[i] + primes[j] + primes[k] * 3 >= bestSum) break;
				for (int l : adj[k]) {
					if (!binary_search(adj[i].begin(), adj[i].end(), l) ||
					    !binary_search(adj[j].begin(), adj[j].end(), l)) continue;
					if (primes[i] + primes[j] + primes[k] + primes[l] * 2 >= bestSum) break;
					for (int m : adj[l]) {
						if (binary_search(adj[i].begin(), adj[i].end(), m) &&
						    binary_search(adj[j].begin(), adj[j].end(), m) &&
						    binary_search(adj[k].begin(), adj[k].end(), m)) {
							int s = primes[i] + primes[j] + primes[k] + primes[l] + primes[m];
							bestSum = min(bestSum, s);
						}
					}
				}
			}
		}
	}
	return bestSum;
}

//	Title:	Problem 60 - Prime Pair Sets
//	URL:	https://projecteuler.net/problem=60
//	Input:	PE060()
//	Output:	26033
//	Status:	Solved
//	Lang:	C++
