/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

int PE051(int num) {
	const int limit = 1000000;
	vector<bool> isPrime(limit, true);
	isPrime[0] = isPrime[1] = false;
	for (int i = 2; i * i < limit; i++) {
		if (isPrime[i]) {
			for (int j = i * i; j < limit; j += i) {
				isPrime[j] = false;
			}
		}
	}

	for (int p = 11; p < limit; p += 2) {
		if (!isPrime[p]) continue;
		string s = to_string(p);
		int len = s.length();
		vector<int> pos[10];
		for (int idx = 0; idx < len; idx++) {
			pos[s[idx] - '0'].push_back(idx);
		}
		for (int d = 0; d <= 10 - num; d++) {
			if (pos[d].empty()) continue;
			int cnt = 0;
			int startK = (pos[d][0] == 0) ? 1 : 0;
			for (int k = startK; k < 10; k++) {
				string t = s;
				for (int idx : pos[d]) {
					t[idx] = '0' + k;
				}
				if (isPrime[stoi(t)]) {
					cnt++;
				}
			}
			if (cnt >= num) {
				return p;
			}
		}
	}
	return -1;
}

//	Title:	Problem 51 - Prime Digit Replacements
//	URL:	https://projecteuler.net/problem=51
//	Input:	PE051(8)
//	Output:	121313
//	Status:	Solved
//	Lang:	C++
