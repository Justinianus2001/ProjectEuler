/*
 * Copyright (c) Justinianus
 * https://github.com/Justinianus2001/ProjectEuler
 */
#include <bits/stdc++.h>
using namespace std;

string PE103() {
	const int N = 7;
	int bestSum = 256;
	vector<int> bestSet;
	vector<int> cur(N);

	auto isValid = [&](int len) {
		// Check condition 2: sum of smallest (k+1) > sum of largest k
		for (int k = 1; 2 * k + 1 <= len; k++) {
			int left = 0, right = 0;
			for (int i = 0; i <= k; i++) left += cur[i];
			for (int i = 0; i < k; i++) right += cur[len - 1 - i];
			if (left <= right) return false;
		}
		// Check condition 1: all subset sums distinct
		vector<int> sums = {0};
		for (int i = 0; i < len; i++) {
			int sz = sums.size();
			for (int j = 0; j < sz; j++) {
				sums.push_back(sums[j] + cur[i]);
			}
		}
		sort(sums.begin(), sums.end());
		for (size_t i = 1; i < sums.size(); i++) {
			if (sums[i] == sums[i - 1]) return false;
		}
		return true;
	};

	function<void(int, int, int)> dfs = [&](int idx, int minVal, int curSum) {
		if (idx == N) {
			if (curSum < bestSum && isValid(N)) {
				bestSum = curSum;
				bestSet = cur;
			}
			return;
		}
		int rem = N - idx;
		for (int v = minVal; curSum + rem * v + rem * (rem - 1) / 2 < bestSum; v++) {
			cur[idx] = v;
			if (idx >= 2 && cur[0] + cur[1] <= cur[idx]) break;
			if (idx >= 4 && !isValid(idx + 1)) continue;
			dfs(idx + 1, v + 1, curSum + v);
		}
	};

	dfs(0, 11, 0);
	string res;
	for (int x : bestSet) res += to_string(x);
	return res;
}

//	Title:	Problem 103 - Special Subset Sums: Optimum
//	URL:	https://projecteuler.net/problem=103
//	Input:	PE103()
//	Output:	20313839404245
//	Status:	Solved
//	Lang:	C++
