/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE074(int num, int term) {
	int fact[10] = {1};
	for (int i = 1; i < 10; i++) {
		fact[i] = fact[i - 1] * i;
	}
	auto sumFactDigit = [&](int n) {
		int s = 0;
		while (n) {
			s += fact[n % 10];
			n /= 10;
		}
		return s;
	};

	const int maxVal = 2600000;
	vector<int> cnt(maxVal, 0);
	cnt[169] = cnt[363601] = cnt[1454] = 3;
	cnt[871] = cnt[45361] = 2;
	cnt[872] = cnt[45362] = 2;

	int res = 0;
	for (int i = 1; i < num; i++) {
		if (!cnt[i]) {
			vector<int> chain;
			int cur = i;
			int tail = 0;
			while (true) {
				if (cnt[cur]) {
					tail = cnt[cur];
					break;
				}
				chain.push_back(cur);
				int next = sumFactDigit(cur);
				if (cur == next) {
					tail = 0;
					break;
				}
				cur = next;
			}
			int len = tail + (int)chain.size();
			for (int x : chain) {
				cnt[x] = len--;
			}
		}
		if (cnt[i] == term) {
			res++;
		}
	}
	return res;
}

//	Title:	Problem 74 - Digit Factorial Chains
//	URL:	https://projecteuler.net/problem=74
//	Input:	PE074(1000000, 60)
//	Output:	402
//	Status:	Solved
//	Lang:	C++
