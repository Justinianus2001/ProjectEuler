/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE070(int num) {
	vector<int> phi(num);
	iota(phi.begin(), phi.end(), 0);
	for (int i = 2; i < num; i++) {
		if (phi[i] == i) {
			for (int j = i; j < num; j += i) {
				phi[j] -= phi[j] / i;
			}
		}
	}

	auto isPerm = [](int a, int b) {
		int cnt[10] = {};
		while (a) {
			cnt[a % 10]++;
			a /= 10;
		}
		while (b) {
			cnt[b % 10]--;
			b /= 10;
		}
		for (int c : cnt) {
			if (c != 0) return false;
		}
		return true;
	};

	int res = 0;
	double mn = DBL_MAX;
	for (int i = 2; i < num; i++) {
		double val = (double)i / phi[i];
		if (val < mn && isPerm(i, phi[i])) {
			mn = val;
			res = i;
		}
	}
	return res;
}

//	Title:	Problem 70 - Totient Permutation
//	URL:	https://projecteuler.net/problem=70
//	Input:	PE070(10000000)
//	Output:	8319823
//	Status:	Solved
//	Lang:	C++
