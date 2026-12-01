/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

long long PE110(long long target) {
	const int primes[] = {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47};
	const int numPrimes = 15;
	unsigned long long threshold = 2ULL * target - 1ULL;
	unsigned long long bestN = ULLONG_MAX;

	function<void(int, int, unsigned long long, unsigned long long)> dfs =
		[&](int idx, int maxExp, unsigned long long curN, unsigned long long divSq) {
			if (divSq > threshold) {
				if (curN < bestN) bestN = curN;
				return;
			}
			if (idx >= numPrimes) return;

			unsigned long long nextN = curN;
			for (int e = 1; e <= maxExp; e++) {
				if (nextN > bestN / primes[idx]) break;
				nextN *= primes[idx];
				dfs(idx + 1, e, nextN, divSq * (2ULL * e + 1ULL));
			}
		};

	dfs(0, 60, 1ULL, 1ULL);
	return (long long)bestN;
}

//	Title:	Problem 110 - Diophantine Reciprocals II
//	URL:	https://projecteuler.net/problem=110
//	Input:	PE110(4000000)
//	Output:	9350130049860600
//	Status:	Solved
//	Lang:	C++
