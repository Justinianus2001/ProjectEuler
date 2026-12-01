/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE104() {
	auto isPandigital9 = [](long long n) {
		if (n < 123456789LL) return false;
		int mask = 0;
		for (int i = 0; i < 9; i++) {
			int d = n % 10;
			if (d == 0 || (mask & (1 << d))) return false;
			mask |= (1 << d);
			n /= 10;
		}
		return mask == ((1 << 10) - 2);
	};

	const long long MOD = 1000000000LL;
	const long double LOG10_PHI = log10((1.0L + sqrt(5.0L)) / 2.0L);
	const long double LOG10_SQRT5 = log10(sqrt(5.0L));

	long long a = 1, b = 1;
	for (int k = 3; ; k++) {
		long long c = (a + b) % MOD;
		a = b;
		b = c;
		if (isPandigital9(c)) {
			long double logVal = k * LOG10_PHI - LOG10_SQRT5;
			long double frac = logVal - floor(logVal);
			long long top9 = (long long)floor(pow(10.0L, frac + 8.0L));
			if (isPandigital9(top9)) {
				return k;
			}
		}
	}
}

//	Title:	Problem 104 - Pandigital Fibonacci Ends
//	URL:	https://projecteuler.net/problem=104
//	Input:	PE104()
//	Output:	329468
//	Status:	Solved
//	Lang:	C++
