/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

long long PE072(int num) {
	long long res = 0;
	vector<int> phi(num + 1);
	iota(begin(phi), end(phi), 0);
	for (int i = 2; i <= num; i ++) {
		if (phi[i] == i) {
			for (int j = 1; i * j <= num; j ++) {
				phi[i * j] -= phi[i * j] / i;
			}
		}
		res += phi[i];
	}
	return res;
}

//	Title:	Problem 72 - Counting Fractions
//	URL:	https://projecteuler.net/problem=72
//	Input:	PE072(1000000)
//	Output:	303963552391
//	Status:	Solved
//	Lang:	C++
