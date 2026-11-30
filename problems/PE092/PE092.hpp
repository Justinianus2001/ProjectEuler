/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE092(int limit) {
	const int maxSum = 600;
	vector<int> dest(maxSum, 0);
	dest[1] = 1;
	dest[89] = 89;

	auto nextNum = [](int n) {
		int s = 0;
		while (n) {
			int d = n % 10;
			s += d * d;
			n /= 10;
		}
		return s;
	};

	for (int i = 1; i < maxSum; i++) {
		int cur = i;
		while (cur != 1 && cur != 89) {
			cur = nextNum(cur);
		}
		dest[i] = cur;
	}

	vector<uint16_t> sumSq(limit, 0);
	int res = 0;
	for (int i = 1; i < limit; i++) {
		int d = i % 10;
		sumSq[i] = sumSq[i / 10] + d * d;
		if (dest[sumSq[i]] == 89) {
			res++;
		}
	}
	return res;
}

//	Title:	Problem 92 - Square Digit Chains
//	URL:	https://projecteuler.net/problem=92
//	Input:	PE092(10000000)
//	Output:	8581146
//	Status:	Solved
//	Lang:	C++
