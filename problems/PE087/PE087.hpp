/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE087(int num) {
	int limit = sqrt(num) + 1;
	vector<bool> sieve(limit, false);
	vector<int> primes;
	for (int i = 2; i < limit; i++) {
		if (!sieve[i]) {
			primes.push_back(i);
			for (long long j = 1LL * i * i; j < limit; j += i) {
				sieve[j] = true;
			}
		}
	}

	vector<uint8_t> ok(num, 0);
	int res = 0;
	for (int p1 : primes) {
		long long v1 = 1LL * p1 * p1;
		if (v1 >= num) break;
		for (int p2 : primes) {
			long long v2 = v1 + 1LL * p2 * p2 * p2;
			if (v2 >= num) break;
			for (int p3 : primes) {
				long long v3 = v2 + 1LL * p3 * p3 * p3 * p3;
				if (v3 >= num) break;
				if (!ok[v3]) {
					ok[v3] = 1;
					res++;
				}
			}
		}
	}
	return res;
}

//	Title:	Problem 87 - Prime Power Triples
//	URL:	https://projecteuler.net/problem=87
//	Input:	PE087(50000000)
//	Output:	1097343
//	Status:	Solved
//	Lang:	C++
