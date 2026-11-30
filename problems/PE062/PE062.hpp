/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

long long PE062(int num) {
	unordered_map<string, vector<long long>> perm;
	size_t curLen = 1;
	for (long long i = 1; ; i++) {
		long long cube = i * i * i;
		string s = to_string(cube);
		if (s.length() > curLen) {
			long long best = LLONG_MAX;
			for (const auto& kv : perm) {
				if (kv.second.size() == (size_t)num) {
					best = min(best, kv.second.front());
				}
			}
			if (best != LLONG_MAX) {
				return best;
			}
			perm.clear();
			curLen = s.length();
		}
		sort(s.begin(), s.end());
		perm[s].push_back(cube);
	}
	return -1;
}

//	Title:	Problem 62 - Cubic Permutations
//	URL:	https://projecteuler.net/problem=62
//	Input:	PE062(5)
//	Output:	127035954683
//	Status:	Solved
//	Lang:	C++
