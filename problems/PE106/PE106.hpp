/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

long long PE106(int n) {
	auto nCr = [](int N, int R) {
		if (R < 0 || R > N) return 0LL;
		long long res = 1;
		for (int i = 1; i <= R; i++) {
			res = res * (N - R + i) / i;
		}
		return res;
	};

	long long res = 0;
	for (int k = 2; 2 * k <= n; k++) {
		long long choose2k = nCr(2 * k, k);
		long long catalan = choose2k / (k + 1);
		res += nCr(n, 2 * k) * (choose2k / 2 - catalan);
	}
	return res;
}

//	Title:	Problem 106 - Special Subset Sums: Meta-testing
//	URL:	https://projecteuler.net/problem=106
//	Input:	PE106(12)
//	Output:	21384
//	Status:	Solved
//	Lang:	C++
