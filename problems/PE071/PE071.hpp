/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE071(int range, int num, int deno) {
	map<double, int> frac;
	for (int i = 1; i <= range; i ++) {
		int j = ceil((double)i / num * deno);
		if (i != num && j <= range && __gcd(i, j) == 1) {
			frac[(double)i / j] = i;
		}
	}
	return rbegin(frac)->second;
}

//	Title:	Problem 71 - Ordered Fractions
//	URL:	https://projecteuler.net/problem=71
//	Input:	PE071(1000000, 3, 7)
//	Output:	428570
//	Status:	Solved
//	Lang:	C++
