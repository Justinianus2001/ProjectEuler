/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

long long PE101(int degree) {
	auto u = [&](int n) {
		long long val = 0, p = 1;
		for (int i = 0; i <= degree; i++) {
			val += p;
			p *= -n;
		}
		return val;
	};

	vector<long long> seq(degree + 1);
	for (int n = 1; n <= degree; n++) {
		seq[n] = u(n);
	}

	long long sumFIT = 0;
	for (int k = 1; k <= degree; k++) {
		vector<long long> diff(seq.begin() + 1, seq.begin() + k + 1);
		long long fit = 0;
		while (!diff.empty()) {
			fit += diff.back();
			vector<long long> nextDiff;
			for (size_t i = 1; i < diff.size(); i++) {
				nextDiff.push_back(diff[i] - diff[i - 1]);
			}
			diff = move(nextDiff);
		}
		sumFIT += fit;
	}
	return sumFIT;
}

//	Title:	Problem 101 - Optimum Polynomial
//	URL:	https://projecteuler.net/problem=101
//	Input:	PE101(10)
//	Output:	37076114526
//	Status:	Solved
//	Lang:	C++
